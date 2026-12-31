import { useEffect, useRef, useState } from "react";
import {
  BuildingArt,
  Dialog,
  canAfford,
  quoteText,
  capacitySummary,
  resourceLabels,
} from "./ui.jsx";

export function BuildingCard({
  slot,
  state,
  transport,
  onPreview,
  onResearch,
  onTrain,
  onActivities,
  focus,
  initialCatalog = false,
}) {
  const [catalog, setCatalog] = useState(initialCatalog),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  const sending = useRef(false),
    card = useRef(null);
  useEffect(() => {
    if (focus) {
      card.current?.scrollIntoView({ block: "nearest" });
      card.current?.focus();
    }
  }, [focus]);
  useEffect(()=>{
    if(!message.endsWith("eingeplant."))return;
    const timer=setTimeout(()=>setMessage(""),4000);
    return ()=>clearTimeout(timer);
  },[message]);
  const job = state.city.constructionQueue.find((j) => j.slotId === slot.id);
  const training = state.military.trainingQueue.filter(
    (j) => (j.trainingSlotId ?? j.barracksSlotId) === slot.id,
  );
  const definition = state.buildings[slot.building],
    quote = state.offers.upgrade[slot.id];
  const online = transport.getSnapshot().status === "connected";
  const reason = (q) =>
    !online
      ? "Verbindung fehlt"
      : job
        ? "Bauauftrag bereits eingeplant"
        : training.length
          ? "Während der Ausbildung gesperrt"
          : state.city.constructionQueue.length >= state.maxQueueLength
            ? "Bauwarteschlange voll"
            : (q?.reason ??
              (!q
                ? "Maximale Stufe erreicht"
                : !canAfford(state, q)
                  ? Object.entries(q.cost)
                      .filter(([k, n]) => n > state.city.resources[k])
                      .map(
                        ([k, n]) =>
                          `${Math.ceil(n - state.city.resources[k])} ${resourceLabels[k]} fehlen`,
                      )
                      .join(" · ")
                  : null));
  async function build(building, offer) {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setMessage("Wird gespeichert …");
    try {
      await transport.request("construction.enqueue", {
        slotId: slot.id,
        building,
        researchEffect: offer.researchEffect,
      });
      setCatalog(false);
      setMessage(
        `${state.buildings[building].label} in ${state.city.name} eingeplant.`,
      );
    } catch (e) {
      setMessage(e.message);
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  return (
    <article
      ref={card}
      tabIndex={-1}
      className={`plot building-card ${slot.building ?? "empty"}${focus ? " selected" : ""}`}
      aria-label={
        definition
          ? `${definition.label}, Stufe ${slot.level}`
          : `Freies Grundstück ${slot.id}`
      }
    >
      {slot.building ? (
        <>
          <div className="parcel"><BuildingArt type={slot.building} level={slot.level} /></div>
          <h3>
            {definition.label} · Stufe {slot.level}
          </h3>
          {job ? <Construction job={job} now={state.serverTime}/> :
            quote && <p>{quoteText({...quote,researchEffect:null})}
              {definition.resource && quote.capacityAfter?.[definition.resource]>state.capacities[definition.resource] &&
                <small>+{quote.capacityAfter[definition.resource]-state.capacities[definition.resource]} Lager · {resourceLabels[definition.resource]}</small>}
            </p>}
          {slot.building === "university" && (
            <button onClick={() => onResearch(slot.buildingId)}>
              Forschen
            </button>
          )}
          {onTrain && (
            <button onClick={onTrain}>
              {slot.building === "vehicleFactory"
                ? "LKWs herstellen"
                : "Ausbilden"}
            </button>
          )}
          {!job && <button className="upgrade"
            disabled={busy || Boolean(reason(quote))}
            onClick={() => build(slot.building, quote)}
          >
            Ausbauen · Stufe {quote?.level ?? slot.level}
          </button>}
          {!job && reason(quote) && <p className="notice">{reason(quote)}</p>}
          {!!training.length && <ol className="training-times">
            {training.map(j=><li key={j.id}>{j.amount} {state.units[j.unit].label}
              <time>{j.pausedForSupply?"Pausiert · Nahrung fehlt":new Date(j.finishesAt).toLocaleTimeString("de-DE")}</time>
            </li>)}
          </ol>}
          {(job || training.length > 0) && (
            <button
              onClick={() =>
                onActivities?.({
                  cityId: state.cityId,
                  slotId: slot.id,
                  type: training.length ? "training" : "build",
                })
              }
            >
              Alle Aufträge
            </button>
          )}
          <details>
            <summary>Mehr</summary>
            {quote?.capacityAfter && <p>Lager danach · {capacitySummary(quote.capacityAfter)}</p>}
            {quote?.researchEffect?.level > 0 && <p>{quoteText(quote)}</p>}
            <p>
              Grundstück {slot.id} · {state.city.name}.{" "}
              {definition.resource
                ? `Produziert ${resourceLabels[definition.resource]}; Forschung und Stadtrollen gelten zusätzlich.`
                : "Wirkung nach Fertigstellung."}
            </p>
            <button
              disabled={busy || !online || Boolean(job) || training.length > 0}
              onClick={() => onPreview(slot)}
            >
              Abreißen
            </button>
          </details>
        </>
      ) : (
        <>
          <div className="survey" aria-hidden="true">＋</div>
          <h3>
            {job?state.buildings[job.building].label:<>Freier {slot.area === "military" ? "Militärbauplatz" : "Bauplatz"}</>}
          </h3>
          {job ? <Construction job={job} now={state.serverTime}/> :
            <button onClick={() => setCatalog(true)}>Bauen</button>}
        </>
      )}
      {message && <p role="status">{message}</p>}
      {catalog && (
        <Dialog
          open
          title={`Bauen · ${state.city.name} · ${slot.id}`}
          kicker="BAUKATALOG"
          className="build-catalog"
          onClose={() => !busy && setCatalog(false)}
        >
          {message && <p role="status">{message}</p>}
          {Object.entries(state.buildings)
            .filter(
              ([, d]) =>
                d.area ===
                (state.city.militarySlots.some((s) => s.id === slot.id)
                  ? "military"
                  : "civil"),
            )
            .map(([key, d]) => {
              const q = state.offers.build[key];
              return (
                <section className="building-option" key={key}>
                  <BuildingArt type={key} />
                  <div className="building-option-content">
                    <h3>{d.label}</h3>
                    <p>{quoteText(q)}</p>
                    {reason(q) && <p className="building-option-reason">{reason(q)}</p>}
                  </div>
                  <button
                    disabled={busy || Boolean(reason(q))}
                    onClick={() => build(key, q)}
                  >
                    Bauen · {d.label} · {q.cost.wood} Holz / {q.cost.stone}{" "}
                    Stein
                  </button>
                </section>
              );
            })}
        </Dialog>
      )}
    </article>
  );
}

function Construction({job,now}) {
  const remaining=Math.max(0, job.finishesAt-now);
  return <div role="status">Stufe {job.level} · {Math.ceil(remaining/1000)} Sek.
    <progress max={job.durationMs} value={Math.max(0,job.durationMs-remaining)}/>
  </div>
}
