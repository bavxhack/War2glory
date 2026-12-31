import { createRequestId } from '../request-id.js';

const initialState = Object.freeze({ status: 'connecting', authenticated: false, game: null, map: null, mapDetails: null, demolition: null, message: '', error: '' });

export class GameTransport {
  #listeners = new Set(); #pending = new Map(); #socket = null; #timer = null; #attempt = 0; #generation = 0; #stopped = true;
  #allianceMapTimer = null;
  #requests = new Map(); #detailsRequestId = null; #demolitionRequestId = null;
  state = initialState;

  constructor({ WebSocketImpl = globalThis.WebSocket, storage = globalThis.localStorage, tabStorage = globalThis.sessionStorage, location = globalThis.location, timers = globalThis } = {}) {
    this.tabStorage = tabStorage; this.selectedCityId = tabStorage?.getItem("strategy.city") ?? null;
    this.WebSocketImpl = WebSocketImpl; this.storage = storage; this.location = location; this.timers = timers;
  }
  subscribe = listener => { this.#listeners.add(listener); return () => this.#listeners.delete(listener); };
  getSnapshot = () => this.state;
  #set(patch) { this.state = { ...this.state, ...patch }; for (const listener of this.#listeners) listener(); }
  start() { if (!this.#stopped) return; this.#stopped = false; this.#connect(); }
  #rejectRequests(message) { for (const request of this.#requests.values()) request.reject(new Error(message)); this.#requests.clear(); }
  stop() { this.timers.clearTimeout(this.#allianceMapTimer); this.#rejectRequests('Verbindung beendet.'); this.#stopped = true; this.#generation += 1; this.timers.clearTimeout(this.#timer); this.#socket?.close(); this.#socket = null; }
  #connect() {
    if (this.#stopped) return;
    const generation = ++this.#generation;
    this.#set({ status: 'connecting' });
    const protocol = this.location?.protocol === 'https:' ? 'wss' : 'ws';
    const socket = new this.WebSocketImpl(`${protocol}://${this.location.host}/game`); this.#socket = socket;
    socket.addEventListener('open', () => {
      if (generation !== this.#generation) return;
      this.#attempt = 0; this.#set({ status: 'connected', error: '', reconciling: Boolean(this.state.game) });
      const token = this.storage?.getItem('strategy.session'); if (token) this.send('auth.resume', { sessionToken: token });
    });
    socket.addEventListener('message', event => { if (generation === this.#generation) this.#receive(event.data); });
    socket.addEventListener('close', () => {
      if (generation !== this.#generation || this.#stopped) return;
      this.#rejectRequests('Verbindung unterbrochen. Ergebnis noch unklar; nach Wiederverbindung den gespeicherten Stand abgleichen.');
      this.#set({ status: 'disconnected', reconciling: true, message: 'Verbindung unterbrochen. Gesendete Aufträge können gespeichert sein. Ergebnis erst nach Abgleich beurteilen.' }); this.#attempt += 1;
      this.#timer = this.timers.setTimeout(() => this.#connect(), Math.min(15_000, 500 * 2 ** this.#attempt));
    });
  }
  #receive(raw) {
    let event; try { event = JSON.parse(raw); } catch { return; }
    // The connection greeting is not a failed resume and must preserve the stored token.
    if (event.type === 'auth.required' && event.requestId === 'connection') {
      if (!this.state.authenticated) this.#set({ message: event.payload.message ?? '' });
      return;
    }
    const request = this.#requests.get(event.requestId);
    if (request && (event.type.startsWith('alliance.') || ['trade.offer.preview','trade.accept.preview','support.preview','training.preview', 'delivery.preview', 'transfer.preview', 'field.scout.preview', 'field.conquest.preview', 'city.found.preview', 'raid.preview', 'scouting.preview', 'general.recruit.preview', 'general.preview', 'research.preview', 'command.ok', 'command.error'].includes(event.type))) {
      this.#requests.delete(event.requestId);
      if (event.type === 'command.error') {
        request.reject(new Error(event.payload.message));
        if (request.type.startsWith('trade.')) return;
      }
      else if (request.cityId && request.cityId !== this.selectedCityId) request.reject(new Error('Stadt wurde gewechselt. Bitte erneut prüfen.'));
      else request.resolve(event.payload);
    }
    if (event.type === 'alliance.changed') {
      this.#set({ allianceRevision: (this.state.allianceRevision ?? 0) + 1, game: this.state.game ? { ...this.state.game, alliance: event.payload } : null });
    }
    if (event.type === 'auth.success') {
      if (event.payload.sessionToken) this.storage?.setItem('strategy.session', event.payload.sessionToken);
      this.#set({ authenticated: true, message: '', error: '' });
    } else if (event.type === 'auth.required') {
      this.#rejectRequests('Sitzung beendet.');
      this.storage?.removeItem('strategy.session'); this.#pending.clear();
      this.#set({ authenticated: false, game: null, map: null, mapDetails: null, demolition: null, error: event.payload.message ?? '' });
    } else if (['city.snapshot', 'city.updated'].includes(event.type)) {
      const cities = event.payload.cities;
      if (cities) {
        if (!cities.some(c => c.id === this.selectedCityId)) this.selectedCityId = cities[0].id;
        if (event.payload.cityId !== this.selectedCityId) { this.sync(); return; }
      }
      if (this.state.game?.cityId === event.payload.cityId && this.state.game?.serverTime > event.payload.serverTime) return;
      const reconciled=this.state.reconciling;if(reconciled)this.#pending.clear();this.#set({ game: event.payload, switching: false, reconciling: false, ...(reconciled?{message:'Verbindung wiederhergestellt. Gespeicherter Stadtstand abgeglichen.'}:{}) });
    }
    else if (event.type === 'map.snapshot' && (!this.selectedCityId || event.payload.cityId === this.selectedCityId)) {
      const old=this.state.map;
      if (old?.world?.instanceId === event.payload.world?.instanceId && Number.isFinite(old?.revision) && event.payload.revision < old.revision) return;
      const selection=this.state.mapDetails,tile=selection?.terrain,v=event.payload.viewport;
      const covered=tile&&v&&tile.x>=v.x&&tile.x<v.x+v.width&&tile.y>=v.y&&tile.y<v.y+v.height;
      const found=covered?event.payload.entities?.find(e=>e.x===tile.x&&e.y===tile.y):null;
      const entity=covered?(found&&found.id===selection.entity?.id?{...selection.entity,...found}:found):selection?.entity;
      this.#set({map:event.payload,...(covered?{mapDetails:{...selection,entity}}:{})});
    }
    else if (event.type === 'map.changed' && this.state.map && event.payload.revision > this.state.map.revision) {
      const refresh = () => {
        if (this.state.status !== 'connected' || !this.state.map) return;
        this.requestMap(this.state.map.viewport);
        const entity = this.state.mapDetails?.entity;
        if (entity && ['own-city','player-city'].includes(entity.type)) this.details(entity.id);
      };
      if (event.payload.reason === 'alliance') {
        this.timers.clearTimeout(this.#allianceMapTimer);
        this.#allianceMapTimer = this.timers.setTimeout(refresh, 100);
      } else refresh();
    }
    else if (event.type === 'map.details' && (!this.#detailsRequestId || event.requestId === this.#detailsRequestId) && (!this.selectedCityId || event.payload.cityId === this.selectedCityId)) this.#set({ mapDetails: event.payload });
    else if (event.type === 'building.preview' && (!this.#demolitionRequestId || event.requestId === this.#demolitionRequestId) && (!this.selectedCityId || event.payload.cityId === this.selectedCityId)) this.#set({ demolition: event.payload });
    else if (event.type === 'command.error') { this.#pending.delete(event.requestId); this.#set({ error: event.payload.message }); }
    else if (event.type === 'command.ok') {
      this.#pending.delete(event.requestId);
      if (event.payload.loggedOut) { this.#rejectRequests('Sitzung beendet.'); this.#pending.clear(); this.storage?.removeItem('strategy.session'); this.#set({ authenticated: false, game: null, map: null, mapDetails: null, demolition: null }); }
      else this.#set({ message: event.payload.duplicate ? 'Auftrag war bereits bestätigt.' : 'Auftrag wurde gespeichert.', error: '' });
    } else if (event.type === 'construction.completed' && (!this.selectedCityId || event.payload.cityId === this.selectedCityId)) this.#set({ message: 'Ein Bauauftrag wurde abgeschlossen.' });
  }
  send(type, payload = {}, requestId = createRequestId()) {
    if (this.#socket?.readyState !== this.WebSocketImpl.OPEN) throw new Error('Keine Verbindung zum Spielserver.');
    if (this.selectedCityId && !['auth.register', 'auth.login', 'auth.resume', 'auth.logout', 'mail.send', 'mail.read'].includes(type)) payload = { cityId: this.selectedCityId, ...payload };
    this.#socket.send(JSON.stringify({ version: 1, type, requestId, payload })); return requestId;
  }
  mutate(type, payload) { const id=createRequestId();this.send(type,payload,id);this.#pending.set(id,{type,payload});return id; }
  request(type, payload) {
    const id = createRequestId();
    return new Promise((resolve, reject) => {
      this.#requests.set(id, { resolve, reject, type, cityId: this.selectedCityId });
      try { this.send(type, payload, id); }
      catch (error) { this.#requests.delete(id); reject(error); }
    });
  }
  login(payload, register = false) { return this.send(register ? 'auth.register' : 'auth.login', payload); }
  logout() { return this.send('auth.logout'); }
  selectCity(id) {
    if(this.state.status!=='connected')throw new Error('Keine Verbindung: Stadtstand kann nicht geladen werden.');
    this.selectedCityId = id; this.tabStorage?.setItem('strategy.city', id);
    this.#rejectRequests('Stadt wurde gewechselt.');
    this.#set({ switching: true, demolition: null, mapDetails: null, map: null }); this.sync();
  }
  sync() { return this.send('city.sync'); }
  requestMap(viewport) { return this.send('map.viewport', viewport); }
  details(id) { const requestId=createRequestId();this.#detailsRequestId=requestId;return this.send('map.details',{id},requestId); }
  previewBuilding(slotId) {const id=createRequestId();this.#demolitionRequestId=id;return this.send('building.preview',{slotId},id);}
  clearDemolition() { this.#demolitionRequestId=createRequestId();this.#set({ demolition: null }); }
  setMapDetails(details) { this.#detailsRequestId=createRequestId();this.#set({ mapDetails: details }); }
  clearMessage() { this.#set({message:''}); }
  setMessage(message) { this.#set({ message, error: '' }); }
  hasPending() { return this.#pending.size > 0; }
}

export const gameTransport = new GameTransport();
