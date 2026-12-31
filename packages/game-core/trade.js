import { cargoAmount, oneWayFuelMilli, RESOURCE_ORDER, validateCargo } from './cargo.js';
import { cityTravel, storeCargo } from './city-logistics.js';
import { resourceCapacities } from './index.js';
import { cargoCapacity, fuelPlan } from './logistics.js';
import { validateMissionUnits } from './military.js';
import { ownedCity } from './multicity.js';
import { loadingRules } from './research.js';

export const emptyTrade = () => ({ orders: [], receipts: [] });
export const tradeActive = (order) => ['open', 'outbound', 'returning'].includes(order.status);

export function tradeTerms(give, receive) {
  const cargo = [validateCargo(give), validateCargo(receive)];
  if (
    cargo.some((load) => !cargoAmount(load)) ||
    RESOURCE_ORDER.some((key) => cargo.every((load) => load[key]))
  )
    throw new Error(
      'Beide Seiten brauchen eine positive Ladung. Jede Ressource darf nur auf einer Seite stehen.',
    );
  return cargo;
}

export function tradeRoute(world, players, owner, cityId, targetCityId) {
  const lookup = (id, playerId) =>
    world.map.entities.find(
      (e) => e.id === id && e.kind === 'player' && (!playerId || e.playerId === playerId),
    );
  const origin = lookup(cityId, owner),
    target = lookup(targetCityId);
  if (!origin || !target || target.playerId === owner || !players.has(target.playerId))
    throw new Error('Wähle eine eigene Stadt und die Stadt eines anderen Kommandanten dieser Welt.');
  ownedCity(players.get(owner), cityId);
  ownedCity(players.get(target.playerId), targetCityId);
  return [origin, target].map(({ id, playerId, name, commanderName, x, y }) => ({
    id,
    playerId,
    name,
    commanderName,
    x,
    y,
  }));
}

export function tradeFlight(player, route, side, cargo, truck, config) {
  const units = { truck };
  validateMissionUnits(units);
  const city = ownedCity(player, route[side].id);
  const rules = loadingRules(config.logistics, { ...city, research: player.research });
  const { distanceFields, travelMs } = cityTravel(...route);
  const oil = fuelPlan(oneWayFuelMilli(units, distanceFields, rules.oilMilliPerField), travelMs, 0).totalOil;
  const capacity = cargoCapacity(units, rules.cargoPerUnit);
  const occupied = cargoAmount(cargo[side]) + oil;
  if (![oil, capacity, occupied].every(Number.isSafeInteger) || oil <= 0)
    throw new Error('Die Fahrt überschreitet den sicheren Zahlenbereich.');
  return { truck, travelMs, oil, capacity, occupied };
}

const cityCapacity = (player, city) => resourceCapacities({ ...city, research: player.research });
export function checkTradeDeparture(player, route, side, cargo, flight) {
  const city = ownedCity(player, route[side].id);
  if (flight.truck > city.military.units.truck) throw new Error('Nicht genügend freie LKW.');
  if (flight.occupied > flight.capacity)
    throw new Error('Waren und Betriebsöl überschreiten die Ladekapazität.');
  const capacities = cityCapacity(player, city);
  for (const key of RESOURCE_ORDER) {
    const cost = cargo[side][key] + (key === 'oil' ? flight.oil : 0);
    if (city.resources[key] < cost)
      throw new Error(
        key === 'oil' ? 'Nicht genügend Öl für Ware und Betrieb.' : `Nicht genügend Ware im Lager (${key}).`,
      );
    if (city.resources[key] - cost + cargo[1 - side][key] > capacities[key] && cargo[1 - side][key])
      throw new Error(`Kein Lagerplatz für die Gegenladung (${key}).`);
  }
}

export function startTrade(order, players, flights, now, sequence) {
  for (const [side, endpoint] of order.route.entries()) {
    const city = ownedCity(players.get(endpoint.playerId), endpoint.id);
    for (const key of RESOURCE_ORDER) city.resources[key] -= order.cargo[side][key];
    city.resources.oil -= flights[side].oil;
    city.military.units.truck -= flights[side].truck;
  }
  Object.assign(order, {
    status: 'outbound',
    version: order.version + 1,
    flights,
    sequence,
    startedAt: now,
    arrivesAt: now + flights[0].travelMs,
    returnsAt: now + 2 * flights[0].travelMs,
  });
}

export function tradeEvents(world, players, now) {
  const events = [];
  for (const order of world.trade.orders) {
    if (order.status === 'open' && now >= order.expiresAt) closeTrade(order, 'expired', order.expiresAt);
    const add = (phase, at) => {
      if (at <= now)
        events.push({
          trade: true,
          phase,
          at,
          player: players.get(order.route[0].playerId),
          mission: order,
          sequence: order.sequence,
        });
    };
    if (order.status === 'outbound') add('arrival', order.arrivesAt);
    if (['outbound', 'returning'].includes(order.status)) add('return', order.returnsAt);
  }
  return events;
}

export function closeTrade(order, status, now) {
  order.status = status;
  order.closedAt = now;
  order.version++;
}

export function finishTrade(world, players, order, phase, at) {
  const owners = order.route.map((endpoint) => players.get(endpoint.playerId));
  const cities = order.route.map((endpoint, side) => ownedCity(owners[side], endpoint.id));
  const capacities = cities.map((city, side) => cityCapacity(owners[side], city));
  if (phase === 'arrival') {
    order.exchanged = order.route.every(
      (endpoint, side) =>
        world.map.entities.some(
          (e) => e.kind === 'player' && e.id === endpoint.id && e.playerId === endpoint.playerId,
        ) &&
        RESOURCE_ORDER.every(
          (key) =>
            !order.cargo[1 - side][key] ||
            Math.floor(capacities[side][key] - cities[side].resources[key]) >= order.cargo[1 - side][key],
        ),
    );
    if (order.exchanged)
      cities.forEach((city, side) => {
        storeCargo(city.resources, order.cargo[1 - side], capacities[side]);
      });
    order.status = 'returning';
    order.version++;
    return;
  }
  order.returns = cities.map((city, side) => {
    city.military.units.truck += order.flights[side].truck;
    return storeCargo(
      city.resources,
      order.exchanged ? validateCargo() : order.cargo[side],
      capacities[side],
      false,
    );
  });
  closeTrade(order, 'completed', at);
}

export function tradeView(world, playerId) {
  let history = 0;
  return world.trade.orders
    .toSorted((a, b) => b.offeredAt - a.offeredAt || b.id.localeCompare(a.id))
    .flatMap((order) => {
      const side = order.route.findIndex((endpoint) => endpoint.playerId === playerId);
      if (side < 0 || (!tradeActive(order) && history++ >= 100)) return [];
      const { id, version, status, route, expiresAt, arrivesAt, returnsAt, exchanged } = order;
      return [
        {
          id,
          version,
          status,
          side,
          route,
          expiresAt,
          arrivesAt,
          returnsAt,
          exchanged,
          give: order.cargo[side],
          receive: order.cargo[1 - side],
          flight: order.flights[side],
          recovery: order.returns?.[side],
        },
      ];
    });
}

export function validateTrade(world) {
  const register = world.trade;
  const invalid = () => {
    throw new Error('Beschädigtes Handelsregister.');
  };
  if (!Array.isArray(register?.orders) || !Array.isArray(register?.receipts)) invalid();
  const ids = new Set(),
    pairs = new Set();
  for (const order of register.orders) {
    if (
      typeof order.id !== 'string' ||
      ids.has(order.id) ||
      !Number.isSafeInteger(order.version) ||
      order.version < 1 ||
      !Array.isArray(order.route) ||
      order.route.length !== 2 ||
      order.route.some((e) => !e || typeof e.playerId !== 'string' || typeof e.id !== 'string') ||
      order.route[0].playerId === order.route[1].playerId ||
      !Array.isArray(order.cargo) ||
      order.cargo.length !== 2 ||
      !Number.isSafeInteger(order.offeredAt) ||
      !Number.isSafeInteger(order.expiresAt) ||
      order.expiresAt <= order.offeredAt
    )
      invalid();
    ids.add(order.id);
    tradeTerms(...order.cargo);
    const traveling = ['outbound', 'returning', 'completed'].includes(order.status);
    if (!traveling && !['open', 'expired', 'rejected', 'withdrawn', 'obsolete'].includes(order.status))
      invalid();
    if (order.status === 'open') {
      const pair = JSON.stringify(order.route.map((e) => e.playerId));
      if (pairs.has(pair)) invalid();
      pairs.add(pair);
    }
    const validateFlight = (flight, side) => {
      if (
        !flight ||
        ['truck', 'travelMs', 'oil', 'capacity', 'occupied'].some(
          (k) => !Number.isSafeInteger(flight[k]) || flight[k] <= 0,
        ) ||
        flight.occupied !== cargoAmount(order.cargo[side]) + flight.oil ||
        flight.occupied > flight.capacity
      )
        invalid();
      validateMissionUnits({ truck: flight.truck });
    };
    if (!Array.isArray(order.flights) || order.flights.length !== (traveling ? 2 : 1)) invalid();
    order.flights.forEach(validateFlight);
    if (
      traveling &&
      (!Number.isSafeInteger(order.sequence) ||
        !Number.isSafeInteger(order.startedAt) ||
        order.flights[0].travelMs !== order.flights[1].travelMs ||
        order.arrivesAt !== order.startedAt + order.flights[0].travelMs ||
        order.returnsAt !== order.arrivesAt + order.flights[1].travelMs)
    )
      invalid();
    if (['returning', 'completed'].includes(order.status) && typeof order.exchanged !== 'boolean') invalid();
    if (order.status === 'completed' && (!Array.isArray(order.returns) || order.returns.length !== 2))
      invalid();
    if (!tradeActive(order) && !Number.isSafeInteger(order.closedAt)) invalid();
  }
  for (const receipt of register.receipts) {
    if (
      !receipt ||
      !['actor', 'requestId', 'fingerprint', 'id'].every((k) => typeof receipt[k] === 'string') ||
      !Number.isSafeInteger(receipt.at)
    )
      invalid();
  }
}
