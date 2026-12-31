import { membership } from './alliances.js';
import { cityView, ownedCity, exposeCity, refreshCities } from './multicity.js';
import { MILITARY_RULES, validateMissionUnits } from './military.js';
import { loadingRules } from './research.js';
import { oneWayFuelMilli } from './cargo.js';
import { cargoCapacity } from './logistics.js';
import { supplySummary } from './supply.js';

const pending = (g) => ['offered', 'accepted'].includes(g.status);
const active = (g) => pending(g) || ['outbound', 'stationed', 'returning'].includes(g.status);
const involved = (g, id) => g.owner === id || g.host === id;
function requireThat(ok, message = 'Auftrag nicht mehr verfügbar. Bitte neu prüfen.') {
  if (!ok) throw new Error(message);
}
function change(g, status, at, reason) {
  g.status = status;
  g.version++;
  g.events.push({ status, at, ...(reason ? { reason } : {}), alive: g.alive });
  if (reason) g.reason = reason;
  if (g.startedAt !== undefined) {
    g.remainingMilli = ['returned', 'lost'].includes(status) ? 0 : (g.reserveMilli / g.amount) * g.alive;
    g.consumedMilli = g.oil * 1000 - g.remainingMilli - (g.lostMilli ?? 0);
  }
}
function bound(world, g) {
  return [g.owner, g.host].every((id, i) => {
    const m = membership(world, id);
    return m?.alliance.id === g.allianceId && m.member.membershipId === g.memberships[i];
  });
}
const rate = (config, n) => config.supply.upkeepPerSecond.infantry * 3600 * n;
export function supportQuote(world, players, owner, { cityId, targetCityId, amount }, config) {
  validateMissionUnits({ infantry: amount });
  const player = players.get(owner),
    origin = ownedCity(player, cityId);
  const a = world.map.entities.find((e) => e.kind === 'player' && e.id === cityId && e.playerId === owner);
  const b = world.map.entities.find((e) => e.kind === 'player' && e.id === targetCityId);
  const own = membership(world, owner),
    other = b && membership(world, b.playerId);
  requireThat(
    a && other && own?.alliance.id === other.alliance.id && owner !== b.playerId,
    'Andere Mitgliedsstadt erforderlich.',
  );
  ownedCity(players.get(b.playerId), b.id);
  const units = { infantry: amount },
    rules = loadingRules(config.logistics, cityView(player, cityId).city);
  const distance = Math.max(1, Math.ceil(Math.hypot(a.x - b.x, a.y - b.y)));
  const reserve = oneWayFuelMilli(units, distance, rules.oilMilliPerField);
  const oil = Number((2n * reserve + 999n) / 1000n),
    capacity = cargoCapacity(units, rules.cargoPerUnit);
  requireThat(oil > 0 && oil <= capacity, 'Traglast für Hin- und Rückweg zu gering.');
  const travelMs = Math.max(MILITARY_RULES.minimumTravelMs, distance * MILITARY_RULES.scoutTravelMsPerField);
  return {
    owner,
    host: b.playerId,
    cityId,
    targetCityId,
    amount,
    origin: origin.name,
    target: b.name,
    sender: own.member.name,
    recipient: other.member.name,
    allianceId: own.alliance.id,
    memberships: [own.member.membershipId, other.member.membershipId],
    oil,
    reserveMilli: Number(reserve),
    travelMs,
    distance,
    capacity,
    loadingVersion: rules.loadingResearch.rulesetVersion,
    upkeep: rate(config, amount),
    rules: rules.version,
    supplyVersion: config.supply.version,
  };
}
function recall(g, now, reason) {
  if (g.status === 'outbound' && !g.direct) {
    g.direct = true;
    change(g, 'outbound', now, reason);
  } else {
    requireThat(g.status === 'stationed');
    g.departedAt = now;
    g.returnsAt = now + g.travelMs;
    change(g, 'returning', now, reason);
  }
}
export function invalidateSupport(world, now) {
  const affected = new Set();
  for (const g of world.support.groups) {
    if (!active(g) || bound(world, g) || g.direct || g.status === 'returning') continue;
    if (pending(g)) change(g, 'cancelled', now, 'Mitgliedschaft beendet');
    else recall(g, now, 'Mitgliedschaft beendet');
    affected.add(g.host);
  }
  return affected;
}
export function applySupport(world, players, actor, type, p, now, config, id) {
  const groups = world.support.groups;
  if (type === 'offer') {
    const q = supportQuote(world, players, actor, p, config);
    const open = groups.filter(pending);
    requireThat(
      !open.some((g) => g.cityId === q.cityId && g.targetCityId === q.targetCityId),
      'Angebot bereits offen.',
    );
    requireThat(
      open.filter((g) => g.owner === actor).length < 10 &&
        open.filter((g) => g.targetCityId === q.targetCityId).length < 10,
      'Höchstens zehn offene Angebote pro Absender und Zielstadt.',
    );
    const g = {
      ...q,
      id,
      version: 0,
      events: [],
      alive: q.amount,
      expiresAt: now + config.support.ttlMs,
      stayMs: config.support.stayMs,
    };
    change(g, 'offered', now);
    groups.push(g);
    return g;
  }
  const g = groups.find((g) => g.id === p.id);
  requireThat(g && involved(g, actor) && g.version === p.version && bound(world, g) && active(g));
  const owner = actor === g.owner;
  if (pending(g)) {
    requireThat(now < g.expiresAt);
    if (type === 'cancel' && owner) change(g, 'cancelled', now, 'Storniert');
    else if (type === 'reject' && !owner) change(g, g.status === 'accepted' ? 'revoked' : 'rejected', now);
    else if (type === 'accept' && !owner && g.status === 'offered') {
      requireThat(p.upkeep === rate(config, g.amount), 'Unterhalt geändert.');
      g.upkeep = p.upkeep;
      change(g, 'accepted', now);
    } else {
      requireThat(type === 'start' && owner && g.status === 'accepted');
      const q = supportQuote(world, players, actor, g, config);
      requireThat(
        q.host === g.host && q.upkeep === g.upkeep,
        'Unterhalt geändert. Neues Angebot erforderlich.',
      );
      requireThat(p.oil === q.oil, 'Ölkosten geändert. Bitte erneut bestätigen.');
      const player = players.get(actor);
      exposeCity(player, g.cityId);
      requireThat(player.military.units.infantry >= g.amount, 'Nicht genügend Infanterie.');
      requireThat(player.city.resources.oil >= q.oil, 'Nicht genügend Öl.');
      player.military.units.infantry -= g.amount;
      player.city.resources.oil -= q.oil;
      Object.assign(g, q, {
        sequence: world.nextEventSequence++,
        startedAt: now,
        arrivesAt: now + q.travelMs,
        autoAt: now + q.travelMs + g.stayMs,
      });
      change(g, 'outbound', now);
    }
  } else {
    requireThat(type === (owner ? 'recall' : 'sendback'));
    recall(g, now, owner ? 'Rückruf' : 'Rücksendung');
  }
  return g;
}

// The adapter is rebuilt at each boundary and never saved in a player file.
export function attachGuests(world, player) {
  for (const city of player.cities) {
    const stationed = world.support.groups.filter(
      (g) => g.status === 'stationed' && g.targetCityId === city.id,
    );
    if (!stationed.length) delete city.military.guests;
    else city.military.guests = stationed.map((g) => ({ id: g.id, amount: g.alive }));
  }
  return exposeCity(player);
}
export function refreshGuests(world, player, now) {
  return refreshCities(attachGuests(world, player), now);
}
export function collectLosses(world, player) {
  for (const c of player.cities)
    for (const guest of c.military.guests ?? []) {
      const g = world.support.groups.find((g) => g.id === guest.id);
      if (!g || g.status !== 'stationed' || guest.amount === g.alive) continue;
      requireThat(guest.amount >= 0 && guest.amount < g.alive);
      for (const { at, amount } of guest.losses) {
        g.alive -= amount;
        g.lostMilli = (g.reserveMilli / g.amount) * (g.amount - g.alive);
        if (!g.alive) g.departedAt = at;
        change(g, g.alive ? 'stationed' : 'lost', at, g.alive ? undefined : 'Hunger');
      }
      delete guest.losses;
      requireThat(g.alive === guest.amount);
    }
}
export function supportEvents(world, players, now) {
  const events = [];
  for (const g of world.support.groups) {
    if (pending(g) && g.expiresAt <= now) change(g, 'expired', g.expiresAt);
    const push = (at, phase, who) => {
      if (at <= now)
        events.push({ at, phase, player: players.get(who), sequence: g.sequence, mission: g, support: true });
    };
    if (g.status === 'outbound') push(g.arrivesAt, 'arrival', g.host);
    if (['outbound', 'stationed'].includes(g.status)) {
      const departure = g.direct ? g.arrivesAt : g.autoAt;
      if (!g.direct) push(departure, 'auto', g.host);
      push(departure + g.travelMs, 'home', g.owner);
    } else if (g.status === 'returning') push(g.returnsAt, 'home', g.owner);
  }
  return events;
}
export function transitionSupport(world, event) {
  const { mission: g, at, phase, player } = event;
  if (g.status === 'lost') return;
  if (phase === 'arrival') {
    if (g.direct) {
      g.returnsAt = at + g.travelMs;
      change(g, 'returning', at);
    } else {
      g.stationedAt = at;
      change(g, 'stationed', at);
    }
  } else if (phase === 'auto') recall(g, at, 'Aufenthalt beendet');
  else {
    requireThat(g.status === 'returning' && at === g.returnsAt);
    exposeCity(player, g.cityId);
    player.military.units.infantry += g.alive;
    change(g, 'returned', at);
  }
  attachGuests(world, player);
}
export function supportView(world, player, config) {
  const id = player.playerId,
    own = membership(world, id);
  const targets = own
    ? world.map.entities
        .filter(
          (e) =>
            e.kind === 'player' &&
            e.playerId !== id &&
            own.alliance.members.some((m) => m.playerId === e.playerId),
        )
        .map((e) => ({ id: e.id, name: e.name, commander: membership(world, e.playerId).member.name }))
    : [];
  const orders = world.support.groups
    .filter((g) => involved(g, id))
    .map((g) => {
      const { memberships, events, capacity, ...view } = g;
      view.mine = g.owner === id;
      if (!view.mine && pending(g)) {
        view.net = supplySummary(cityView(player, g.targetCityId)).net * 3600;
        view.extra = rate(config, g.amount);
        view.promised = world.support.groups
          .filter(
            (o) =>
              o !== g &&
              o.targetCityId === g.targetCityId &&
              ['accepted', 'outbound'].includes(o.status) &&
              !o.direct,
          )
          .reduce((n, o) => n + rate(config, o.amount), 0);
      }
      return view;
    });
  return { targets, orders, stayMs: config.support.stayMs };
}

export function validateSupport(world) {
  const { groups, receipts } = world.support ?? {};
  const error = 'Inkonsistentes Unterstützungsregister.';
  requireThat(Array.isArray(groups) && Array.isArray(receipts), error);
  const seen = new Set();
  for (const g of groups) {
    requireThat(
      g &&
        typeof g.id === 'string' &&
        !seen.has(g.id) &&
        g.owner !== g.host &&
        [g.owner, g.host].every((id, i) =>
          world.map.entities.some((e) => e.id === [g.cityId, g.targetCityId][i] && e.playerId === id),
        ) &&
        Number.isSafeInteger(g.amount) &&
        g.amount > 0 &&
        Number.isSafeInteger(g.alive) &&
        g.alive >= 0 &&
        g.alive <= g.amount &&
        (active(g) ||
          ['cancelled', 'revoked', 'rejected', 'expired', 'lost', 'returned'].includes(g.status)) &&
        (g.status === 'lost') === (g.alive === 0) &&
        g.events?.length === g.version &&
        g.events.at(-1)?.status === g.status &&
        g.events.at(-1).alive === g.alive &&
        g.oil === Math.ceil((g.reserveMilli * 2) / 1000) &&
        g.reserveMilli > 0 &&
        (g.lostMilli ?? 0) === (g.reserveMilli / g.amount) * (g.amount - g.alive) &&
        Number.isSafeInteger(g.expiresAt) &&
        Number.isSafeInteger(g.stayMs) &&
        g.stayMs > 0 &&
        Array.isArray(g.memberships) &&
        g.memberships.length === 2 &&
        (g.startedAt === undefined ||
          g.consumedMilli + g.remainingMilli + (g.lostMilli ?? 0) === g.oil * 1000) &&
        (g.status !== 'returning' || Number.isFinite(g.returnsAt)) &&
        (!['stationed', 'outbound'].includes(g.status) ||
          (Number.isFinite(g.autoAt) && Number.isFinite(g.arrivesAt))) &&
        (!active(g) || g.status === 'returning' || g.direct || bound(world, g)),
      error,
    );
    seen.add(g.id);
  }
  for (const receipt of receipts)
    requireThat(
      receipt && seen.has(receipt.id) && receipt.actor && receipt.requestId && receipt.fingerprint,
      error,
    );
}
