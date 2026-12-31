import { createHash, randomUUID } from 'node:crypto';
import { stableJSON } from '../../packages/game-core/city-logistics.js';
import { exposeCity, refreshCities } from '../../packages/game-core/multicity.js';
import {
  checkTradeDeparture,
  closeTrade,
  startTrade,
  tradeFlight,
  tradeRoute,
  tradeTerms,
  validateTrade,
} from '../../packages/game-core/trade.js';

const offerFields = ['cityId', 'targetCityId', 'give', 'receive', 'truck'];
const orderFields = ['cityId', 'id', 'version'];
const fields = {
  'offer.preview': offerFields,
  offer: [...offerFields, 'confirmation'],
  'accept.preview': [...orderFields, 'truck'],
  accept: [...orderFields, 'truck', 'confirmation'],
  withdraw: orderFields,
  reject: orderFields,
};
const digest = (value) => createHash('sha256').update(stableJSON(value)).digest('hex');
const unavailable = () => new Error('Handel zurzeit nicht möglich.');
const replayMs = 30 * 24 * 3600000;
const rateWindows = new WeakMap();

// Shared by all sessions of a player, including previews.
function checkRate(storage, actor, now) {
  if (!rateWindows.has(storage)) rateWindows.set(storage, new Map());
  const windows = rateWindows.get(storage);
  const recent = (windows.get(actor) ?? []).filter((at) => at > now - 10000);
  if (recent.length >= 24) throw new Error('Zu viele Handelsanfragen. Bitte kurz warten.');
  windows.set(actor, [...recent, now]);
}

export async function tradeRequest(storage, peer, message, now) {
  const { type, requestId, payload } = message;
  const action = type.slice(6),
    actor = peer.playerId;
  if (
    !Object.hasOwn(fields, action) ||
    !payload ||
    Array.isArray(payload) ||
    Object.keys(payload).some((key) => !fields[action].includes(key))
  )
    throw unavailable();
  checkRate(storage, actor, now);
  const players = await storage.advanceWorld(now);
  const world = storage.world,
    next = structuredClone(world);
  const register = next.trade;
  const fingerprint = digest([type, payload]);
  const prior = register.receipts.find((r) => r.actor === actor && r.requestId === requestId);
  if (prior) {
    if (fingerprint !== prior.fingerprint)
      throw new Error('Befehls-ID bereits mit anderem Inhalt verwendet.');
    return { id: prior.id, duplicate: true, status: prior.status };
  }
  let order,
    affected = [];
  if (action === 'offer' || action === 'offer.preview') {
    const route = tradeRoute(world, players, actor, payload.cityId, payload.targetCityId);
    const cargo = tradeTerms(payload.give, payload.receive);
    const flight = tradeFlight(players.get(actor), route, 0, cargo, payload.truck, storage.config);
    checkTradeDeparture(players.get(actor), route, 0, cargo, flight);
    const confirmation = digest([route.map((e) => e.id), cargo, flight]);
    if (action.endsWith('.preview')) return { route, ...flight, confirmation };
    if (payload.confirmation !== confirmation) throw new Error('Fahrtwerte geändert. Bitte erneut prüfen.');
    const outgoing = register.orders.filter((o) => o.status === 'open' && o.route[0].playerId === actor);
    if (
      outgoing.length >= storage.config.trade.maxOpen ||
      outgoing.some((o) => o.route[1].playerId === route[1].playerId)
    )
      throw new Error(
        'Limit offener Angebote erreicht oder bereits ein Angebot an diesen Kommandanten offen.',
      );
    order = {
      id: randomUUID(),
      route,
      cargo,
      flights: [flight],
      status: 'open',
      version: 1,
      offeredAt: now,
      expiresAt: now + storage.config.trade.ttlMs,
    };
    register.orders.push(order);
  } else {
    order = register.orders.find((o) => o.id === payload.id);
    const side = action === 'withdraw' ? 0 : 1;
    if (
      !order ||
      order.status !== 'open' ||
      order.route[side].playerId !== actor ||
      order.route[side].id !== payload.cityId ||
      order.version !== payload.version
    )
      throw unavailable();
    if (action === 'withdraw' || action === 'reject') {
      closeTrade(order, action === 'withdraw' ? 'withdrawn' : 'rejected', now);
    } else {
      const [sender, recipient] = order.route.map((endpoint) => players.get(endpoint.playerId));
      let route;
      try {
        route = tradeRoute(world, players, sender.playerId, order.route[0].id, order.route[1].id);
      } catch {
        throw unavailable();
      }
      if (route[1].playerId !== actor) throw unavailable();
      const receiverFlight = tradeFlight(recipient, route, 1, order.cargo, payload.truck, storage.config);
      checkTradeDeparture(recipient, route, 1, order.cargo, receiverFlight);
      const confirmation = digest([order.id, order.version, receiverFlight]);
      if (action.endsWith('.preview')) return { ...receiverFlight, confirmation };
      if (payload.confirmation !== confirmation) throw new Error('Fahrtwerte geändert. Bitte erneut prüfen.');
      const senderFlight = tradeFlight(sender, route, 0, order.cargo, order.flights[0].truck, storage.config);
      if (stableJSON(senderFlight) !== stableJSON(order.flights[0])) {
        closeTrade(order, 'obsolete', now);
      } else {
        try {
          checkTradeDeparture(sender, route, 0, order.cargo, senderFlight);
        } catch {
          throw unavailable();
        }
        startTrade(order, players, [senderFlight, receiverFlight], now, next.nextEventSequence++);
        affected = [sender, recipient].map((player) => refreshCities(exposeCity(player), now));
      }
    }
  }
  const active = register.orders.filter((o) => ['open', 'outbound', 'returning'].includes(o.status));
  const finished = register.orders
    .filter((o) => o.closedAt !== undefined)
    .sort((a, b) => b.closedAt - a.closedAt || a.id.localeCompare(b.id));
  const historyCounts = new Map();
  register.orders = [
    ...active,
    ...finished.filter((o) => {
      const ids = o.route.map((e) => e.playerId);
      const keep = ids.some((id) => (historyCounts.get(id) ?? 0) < 100);
      for (const id of ids) historyCounts.set(id, (historyCounts.get(id) ?? 0) + 1);
      return keep;
    }),
  ];
  const activeIds = new Set(active.map((o) => o.id));
  register.receipts = register.receipts.filter((r) => activeIds.has(r.id) || now - r.at < replayMs);
  register.receipts.push({ actor, requestId, fingerprint, id: order.id, status: order.status, at: now });
  validateTrade(next);
  storage.world = next;
  try {
    await storage.commitPlayers(affected, true);
  } catch (error) {
    storage.world = world;
    throw error;
  }
  return { id: order.id, status: order.status };
}
