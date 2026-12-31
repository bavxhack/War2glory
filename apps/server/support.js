import { randomUUID, createHash } from 'node:crypto';
import { stableJSON } from '../../packages/game-core/city-logistics.js';
import {
  applySupport,
  refreshGuests,
  supportQuote,
  validateSupport,
} from '../../packages/game-core/support.js';

export async function supportRequest(storage, peer, message, now) {
  const players = await storage.advanceWorld(now);
  const { type, requestId, payload: p } = message,
    actor = peer.playerId;
  const world = storage.world,
    action = type.slice(8);
  const fields = {
    preview: ['amount', 'targetCityId'],
    offer: ['amount', 'targetCityId'],
    accept: ['id', 'version', 'upkeep'],
    start: ['id', 'version', 'oil'],
    cancel: ['id', 'version'],
    reject: ['id', 'version'],
    recall: ['id', 'version'],
    sendback: ['id', 'version'],
  };
  if (
    !Object.hasOwn(fields, action) ||
    Object.keys(p).some((k) => k !== 'cityId' && !fields[action].includes(k))
  )
    throw new Error('Unbekannter Unterstützungsbefehl.');
  if (action === 'preview') {
    const { memberships, ...quote } = supportQuote(world, players, actor, p, storage.config);
    return quote;
  }
  const fingerprint = createHash('sha256')
    .update(stableJSON([type, p]))
    .digest('hex');
  const prior = world.support.receipts.find((r) => r.actor === actor && r.requestId === requestId);
  if (prior) {
    if (prior.fingerprint !== fingerprint)
      throw new Error('Befehls-ID bereits mit anderem Inhalt verwendet.');
    return { duplicate: true, id: prior.id };
  }
  const next = structuredClone(world);
  const g = applySupport(next, players, actor, action, p, now, storage.config, randomUUID());
  next.support.receipts.push({ actor, requestId, fingerprint, id: g.id });
  validateSupport(next);
  const affected = [g.owner, g.host].map((id) => refreshGuests(next, players.get(id), now));
  storage.world = next;
  try {
    await storage.commitPlayers(affected, true);
  } catch (e) {
    storage.world = world;
    throw e;
  }
  return { accepted: true, id: g.id };
}
