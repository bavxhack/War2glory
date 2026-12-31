import { useRef, useState } from 'react';
import { usePreview, previewVersion } from './usePreview.js';

const resources = { wood: 'Holz', stone: 'Stein', food: 'Nahrung', oil: 'Öl' };
const warning =
  'Fehlt bei Ankunft Lagerplatz, fahren beide Ladungen zurück. Bei der Rückkehr kann Ware verfallen, wenn dein Lager voll ist.';
const labels = {
  open: 'Offen',
  withdrawn: 'Zurückgezogen',
  rejected: 'Abgelehnt',
  expired: 'Abgelaufen',
  obsolete: 'Überholt',
  outbound: 'Hinfahrt',
  returning: 'Rückfahrt',
  completed: 'Abgeschlossen',
};
const quantity = (cargo) =>
  Object.entries(resources)
    .filter(([key]) => cargo?.[key] > 0)
    .map(([key, label]) => `${cargo[key].toLocaleString('de-DE', { maximumFractionDigits: 3 })} ${label}`)
    .join(', ') || 'Keine';
const cityLabel = (city) => `${city.name} (${city.x}, ${city.y})`;
const time = (at) => new Date(at).toLocaleString('de-DE');
const pending = (order) => ['outbound', 'returning'].includes(order.status);

function Flight({ flight, now, free }) {
  return (
    <p>
      {free} freie LKW · {flight.truck} eingesetzt · {flight.oil} Betriebsöl · Ladung inklusive Öl{' '}
      {flight.occupied}/{flight.capacity}
      <br />
      Geschätzte Ankunft {time(now + flight.travelMs)} · Rückkehr {time(now + 2 * flight.travelMs)}
    </p>
  );
}

function Quantities({ label, cargo, change }) {
  return (
    <fieldset className="trade-quantities">
      <legend>{label}</legend>
      {Object.entries(resources).map(([key, name]) => (
        <label key={key}>
          {name}
          <input
            aria-label={`${label}: ${name}`}
            type="number"
            min="0"
            step="1"
            value={cargo[key] ?? ''}
            onChange={(event) => change({ ...cargo, [key]: Number(event.target.value) })}
          />
        </label>
      ))}
    </fieldset>
  );
}

function Entry({ order, state, transport, onSource, perform, busy }) {
  const [truck, setTruck] = useState(1);
  const city = order.route[order.side],
    other = order.route[1 - order.side];
  const correctCity = city.id === state.cityId;
  const incoming = order.side === 1;
  const payload = { cityId: city.id, id: order.id, version: order.version, truck };
  const proposal = usePreview(
    transport,
    'trade.accept.preview',
    payload,
    previewVersion(state),
    incoming && order.status === 'open' && correctCity && Number.isSafeInteger(truck) && truck > 0,
  );
  return (
    <article className="transport-row">
      <h4>
        {cityLabel(city)} ↔ {cityLabel(other)} · {other.commanderName}
      </h4>
      <p>
        {labels[order.status]}
        {order.status === 'open' && ` · bis ${time(order.expiresAt)}`}
      </p>
      <p>
        Du gibst {quantity(order.give)}. Du erhältst {quantity(order.receive)}.
      </p>
      {pending(order) && (
        <p>
          Ankunft {time(order.arrivesAt)} · Rückkehr {time(order.returnsAt)}
          {order.status === 'returning' && (order.exchanged ? ' · Getauscht' : ' · Tausch fehlgeschlagen')}
        </p>
      )}
      {order.status === 'open' &&
        (!correctCity ? (
          <button onClick={() => onSource(city.id, { mode: 'trade' })}>Zu {city.name} wechseln</button>
        ) : incoming ? (
          <>
            <label>
              LKW zur Annahme
              <input
                type="number"
                min="1"
                step="1"
                value={truck}
                onChange={(e) => setTruck(Number(e.target.value))}
              />
            </label>
            {proposal.preview ? (
              <Flight flight={proposal.preview} now={state.serverTime} free={state.military.units.truck} />
            ) : (
              <p role="status">{proposal.status}</p>
            )}
            <p>{warning}</p>
            <button
              disabled={busy || !proposal.preview}
              onClick={async () => {
                if (!(await perform('accept', { ...payload, confirmation: proposal.preview.confirmation })))
                  proposal.invalidate();
              }}
            >
              Annehmen und beide Fahrten starten
            </button>{' '}
            <button
              disabled={busy}
              onClick={() => perform('reject', { cityId: city.id, id: order.id, version: order.version })}
            >
              Ablehnen
            </button>
          </>
        ) : (
          <button
            disabled={busy}
            onClick={() => perform('withdraw', { cityId: city.id, id: order.id, version: order.version })}
          >
            Zurückziehen
          </button>
        ))}
    </article>
  );
}

export function TradeReports({ orders }) {
  const reports = orders.filter((order) => order.status === 'completed');
  if (!reports.length) return null;
  return (
    <details className="card trade-reports">
      <summary>Handelsberichte ({reports.length})</summary>
      {reports.map((order) => (
        <article className="transport-row" key={order.id}>
          <h4>
            {order.exchanged ? 'Tausch erfolgreich' : 'Tausch fehlgeschlagen'} · {time(order.returnsAt)}
          </h4>
          <p>
            {cityLabel(order.route[order.side])} ↔ {cityLabel(order.route[1 - order.side])} ·{' '}
            {order.route[1 - order.side].commanderName}
          </p>
          <p>
            Vereinbart: {quantity(order.give)} gegen {quantity(order.receive)}. Erhalten:{' '}
            {quantity(order.exchanged ? order.receive : null)}.
          </p>
          <p>
            {order.flight.truck} LKW · {order.flight.oil} Öl verbraucht · Rückfracht eingelagert:{' '}
            {quantity(order.recovery.stored)} · Verfallen: {quantity(order.recovery.remaining)}
          </p>
        </article>
      ))}
    </details>
  );
}

export function Trade({ state, transport, connected, targetId, setTarget, onSource, setDirty, onBack }) {
  const [give, setGive] = useState({}),
    [receive, setReceive] = useState({});
  const [truck, setTruck] = useState(1),
    [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const payload = { cityId: state.cityId, targetCityId: targetId, give, receive, truck };
  const preview = usePreview(
    transport,
    'trade.offer.preview',
    payload,
    previewVersion(state),
    Boolean(targetId) &&
      Object.values(give).some((n) => n > 0) &&
      Object.values(receive).some((n) => n > 0) &&
      truck > 0,
  );
  const edit = (setter) => (value) => {
    setter(value);
    setDirty(true);
  };
  async function perform(action, fields) {
    if (sending.current || !connected) return false;
    sending.current = true;
    setBusy(true);
    setNotice('');
    try {
      const result = await transport.request(`trade.${action}`, fields);
      setNotice(
        result.status === 'obsolete'
          ? 'Fahrtwerte geändert. Angebot ohne Buchung geschlossen.'
          : 'Handel aktualisiert.',
      );
      return true;
    } catch (error) {
      setNotice(error.message);
      return false;
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  const groups = [
    ['Eingang', state.trade.filter((o) => o.status === 'open' && o.side === 1)],
    ['Gesendet', state.trade.filter((o) => o.status === 'open' && o.side === 0)],
    ['Unterwegs', state.trade.filter(pending)],
  ];
  const origin = state.logisticsTargets.find((city) => city.id === state.cityId);
  return (
    <section className="trade-view">
      {onBack && <button onClick={onBack}>Zurück zur Weltkarte</button>}
      {notice && <p role="status">{notice}</p>}
      <form
        className="card logistics-form"
        onSubmit={async (event) => {
          event.preventDefault();
          if (!preview.preview) return;
          if (await perform('offer', { ...payload, confirmation: preview.preview.confirmation })) {
            setGive({});
            setReceive({});
            setDirty(false);
          } else preview.invalidate();
        }}
      >
        <h3>Handel anbieten</h3>
        <p>Ausgangsstadt · {origin ? cityLabel(origin) : state.city.name}</p>
        <label>
          Zielstadt
          <select value={targetId} onChange={(e) => edit(setTarget)(e.target.value)}>
            <option value="">Stadt auswählen</option>
            {state.logisticsTargets
              .filter((city) => !city.own)
              .map((city) => (
                <option value={city.id} key={city.id}>
                  {cityLabel(city)} · {city.commanderName}
                </option>
              ))}
          </select>
        </label>
        <div className="logistics-route trade-route">
          <Quantities label="Du gibst" cargo={give} change={edit(setGive)} />
          <Quantities label="Du erhältst" cargo={receive} change={edit(setReceive)} />
        </div>
        <label>
          LKW für das Angebot
          <input
            type="number"
            min="1"
            step="1"
            value={truck}
            onChange={(e) => edit(setTruck)(Number(e.target.value))}
          />
        </label>
        {preview.preview ? (
          <Flight flight={preview.preview} now={state.serverTime} free={state.military.units.truck} />
        ) : (
          <p role="status">
            {state.military.units.truck} freie LKW · {preview.status}
          </p>
        )}
        <p>
          Bei Annahme starten deine LKW auch dann, wenn du offline bist. Bis dahin bleibt alles verfügbar.
        </p>
        <p>{warning}</p>
        <button disabled={busy || !preview.preview}>Verbindlich anbieten</button>
      </form>
      {groups.map(([label, orders]) => (
        <section key={label} className={`card logistics-form ${label === "Eingang" && orders.length ? "trade-incoming" : ""}`}>
          <h3>
            {label} ({orders.length})
          </h3>
          {orders.map((order) => (
            <Entry
              key={order.id}
              {...{ order, state, transport, onSource, perform }}
              busy={busy || !connected}
            />
          ))}
          {!orders.length && <p>Keine Einträge.</p>}
        </section>
      ))}
      <TradeReports orders={state.trade} />
    </section>
  );
}
