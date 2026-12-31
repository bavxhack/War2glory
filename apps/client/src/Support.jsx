import { useState, useRef } from 'react';
import { usePreview } from './usePreview.js';
import { formatDuration } from './ui.jsx';

const date = (ms) => new Date(ms).toLocaleString('de-DE');
const number = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 3 });
const status = {
  offered: 'Angeboten',
  accepted: 'Zugesagt',
  outbound: 'Hinreise',
  stationed: 'Stationiert',
  returning: 'Rückreise',
  returned: 'Zurückgekehrt',
  lost: 'Vollständiger Verlust',
  rejected: 'Abgelehnt',
  revoked: 'Widerrufen',
  cancelled: 'Storniert',
  expired: 'Abgelaufen',
};
const finished = (g) => ['returned', 'lost'].includes(g.status);
const active = (g) => ['offered', 'accepted', 'outbound', 'stationed', 'returning'].includes(g.status);
const route = (g) => g.origin + ' (' + g.sender + ') → ' + g.target + ' (' + g.recipient + ')';
function Report({ g }) {
  const lost = g.lostMilli ?? 0;
  return (
    <article>
      <strong>
        {status[g.status]} · {route(g)}
      </strong>
      <p>
        {g.amount} entsandt · {g.amount - g.alive} verloren · {g.alive} zurück · {g.reason}
      </p>
      <p>
        Stationiert für {formatDuration(g.stationedAt ? g.departedAt - g.stationedAt : 0)} · {g.oil} Öl
        bezahlt · {number(g.consumedMilli / 1000)} verbraucht · {number(lost / 1000)} verloren
      </p>
    </article>
  );
}
export function SupportSummary({ state, cityId, reports = false }) {
  const items = state.support.orders.filter((g) =>
    reports ? finished(g) : active(g) && (!cityId || (g.mine ? g.cityId : g.targetCityId) === cityId),
  );
  if (!items.length) return null;
  return (
    <details className="support-summary" open={!reports}>
      <summary>
        {reports ? 'Unterstützungsberichte' : 'Bündnisunterstützung'} ({items.length})
      </summary>
      {items
        .slice()
        .reverse()
        .map((g) =>
          reports ? (
            <Report key={g.id} g={g} />
          ) : (
            <p key={g.id}>
              {route(g)} · {g.alive} Infanteristen ·{' '}
              {g.status === 'stationed' ? (g.mine ? 'Bei Verbündeten' : 'Zu Gast') : status[g.status]} ·
              Logistik → Unterstützung
            </p>
          ),
        )}
    </details>
  );
}
function Order({ g, state, transport, submit, busy }) {
  const start = g.mine && g.status === 'accepted';
  const {
    preview,
    status: hint,
    invalidate,
  } = usePreview(
    transport,
    'support.preview',
    { cityId: g.cityId, targetCityId: g.targetCityId, amount: g.amount },
    [g.id, g.version, state.logisticsRules.version, state.supplyRules.version],
    start,
  );
  const action = (key, label, fields = {}) => (
    <button
      disabled={busy}
      onClick={async () => {
        if (!(await submit(key, { id: g.id, version: g.version, ...fields }))) invalidate();
      }}
    >
      {label}
    </button>
  );
  const pending = ['offered', 'accepted'].includes(g.status);
  const net = g.net - g.extra;
  return (
    <article>
      <span className="kicker">{status[g.status]}</span>
      <h3>{route(g)}</h3>
      <p>
        {g.alive} Infanteristen · {g.amount - g.alive} verloren · höchstens {g.stayMs / 3600000} Std. vor Ort
      </p>
      {!pending && (
        <p>
          {g.oil} Öl bezahlt · {number(g.remainingMilli / 1000)} gebunden ·{' '}
          {number((g.lostMilli ?? 0) / 1000)} verloren
        </p>
      )}
      {pending && (
        <>
          <p>
            Gültig bis {date(g.expiresAt)} · je Strecke {formatDuration(preview?.travelMs ?? g.travelMs)} ·{' '}
            {number(g.extra ?? g.upkeep)} Nahrung/h · {preview?.oil ?? g.oil} Öl für beide Wege
          </p>
          {!g.mine && (
            <>
              <p>
                Bilanz pro Stunde {number(g.net)} → {number(net)} · weitere Zusagen {number(g.promised)}{' '}
                Nahrung/h
              </p>
              {net - g.promised < 0 && (
                <p role="alert">Defizit mit Zusagen · Bei Hunger gehen auch Gäste verloren.</p>
              )}
              {g.status === 'offered' ? (
                <>
                  {action('accept', 'Aufnahme erlauben', { upkeep: g.extra })}
                  {action('reject', 'Ablehnen')}
                </>
              ) : (
                action('reject', 'Zusage widerrufen')
              )}
            </>
          )}
          {start &&
            (!preview ? (
              <p>{hint}</p>
            ) : preview.upkeep !== g.upkeep ? (
              <p>Unterhalt geändert. Bitte stornieren und neu anbieten.</p>
            ) : (
              action('start', 'Für ' + preview.oil + ' Öl entsenden', { oil: preview.oil })
            ))}
          {g.mine && action('cancel', 'Angebot stornieren')}
          <p>Am Zug · {g.status === 'offered' ? g.recipient : g.sender}</p>
        </>
      )}
      {g.status === 'outbound' && (
        <>
          <p>
            Ankunft {date(g.arrivesAt)} · Der Hinweg endet regulär. Die direkte Rückfahrt ohne Aufenthalt ist
            unwiderruflich.
          </p>
          {g.direct ? (
            <strong>Direkte Rückfahrt vorgemerkt</strong>
          ) : (
            action(g.mine ? 'recall' : 'sendback', 'Bei Ankunft direkt zurück')
          )}
        </>
      )}
      {['outbound', 'stationed'].includes(g.status) && (
        <p>
          Automatische Abfahrt {date(g.direct ? g.arrivesAt : g.autoAt)} · zu Hause{' '}
          {date((g.direct ? g.arrivesAt : g.autoAt) + g.travelMs)}
        </p>
      )}
      {g.status === 'stationed' &&
        action(g.mine ? 'recall' : 'sendback', g.mine ? 'Zurückrufen' : 'Nach Hause schicken')}
      {g.status === 'returning' && (
        <p>
          {g.reason} · Heimkehr {date(g.returnsAt)}
        </p>
      )}
    </article>
  );
}
export function Support({ state, transport, connected, targetId, setTarget, onSource, setDirty }) {
  const [amount, setAmount] = useState(1),
    [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  const lock = useRef(false);
  const { targets, orders, stayMs } = state.support;
  const draft = { cityId: state.cityId, targetCityId: targetId, amount };
  const {
    preview,
    status: hint,
    invalidate,
  } = usePreview(
    transport,
    'support.preview',
    draft,
    [state.alliance?.membershipId, state.logisticsRules.version, state.supplyRules.version],
    targets.some((c) => c.id === targetId) && Number.isSafeInteger(amount) && amount > 0,
  );
  async function submit(action, fields) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      await transport.request('support.' + action, fields);
      if (action === 'offer') {
        setTarget('');
        setDirty(false);
        setAmount(1);
      }
      return true;
    } catch (e) {
      setError(e.message);
      invalidate();
      if (connected)
        try {
          transport.sync();
        } catch {}
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="support">
      <h3>Stationierte Unterstützung</h3>
      <p>
        Die Infanterie gehört weiterhin dem Absender. Die Gaststadt versorgt sie für höchstens{' '}
        {stayMs / 3600000} Std. vor Ort. Kein Kampfbonus. Beide Seiten können die Rückreise auslösen.
      </p>
      {error && <p role="alert">{error}</p>}
      {orders.filter(active).map((g) => (
        <Order key={g.id} {...{ g, state, transport, submit }} busy={busy || !connected} />
      ))}
      {targets.length ? (
        <section className="card logistics-form">
          <h3>Unterstützung anbieten</h3>
          <label>
            Ausgangsstadt
            <select
              value={state.cityId}
              onChange={(e) => onSource(e.target.value, { mode: 'support', targetCityId: targetId })}
            >
              {state.cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Mitgliedsstadt
            <select
              value={targetId}
              onChange={(e) => {
                setTarget(e.target.value);
                setDirty(true);
              }}
            >
              <option value="">Ziel auswählen</option>
              {targets.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name} · {c.commander}
                </option>
              ))}
            </select>
          </label>
          <label>
            Infanterie · {state.military.units.infantry} verfügbar
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value === '' ? '' : Number(e.target.value));
                setDirty(true);
              }}
            />
          </label>
          {preview ? (
            <p>
              {route(preview)} · Hin- und Rückreise je {formatDuration(preview.travelMs)} · einmalig{' '}
              {preview.oil} Öl beim Start · zusätzlich {number(preview.upkeep)} Nahrung/h vor Ort
            </p>
          ) : (
            <p>{hint}</p>
          )}
          <p>Das Angebot reserviert nichts. Erst nach Zusage ausdrücklich entsenden.</p>
          <button disabled={!preview || busy || !connected} onClick={() => submit('offer', draft)}>
            Angebot senden
          </button>
        </section>
      ) : (
        <p>Für neue Angebote ist eine andere Mitgliedsstadt erforderlich.</p>
      )}
      <SupportSummary state={state} reports />
      {orders
        .filter((g) => !active(g) && !finished(g))
        .slice(-10)
        .reverse()
        .map((g) => (
          <p key={g.id}>
            {route(g)} · {status[g.status]} {g.reason}
          </p>
        ))}
    </section>
  );
}
