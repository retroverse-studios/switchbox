// Keeps your ROMs and the layout of the shelves in this browser. If the browser will not, the page works as before, until it is closed.
let db = null; export let works = false;
const ask = (r) => new Promise((yes, no) => { r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); });
const open = () => new Promise((yes, no) => { const r = indexedDB.open('switchbox', 1); r.onupgradeneeded = () => { r.result.createObjectStore('roms', { keyPath: 'id' }); r.result.createObjectStore('things'); }; r.onsuccess = () => yes(r.result); r.onerror = r.onblocked = () => no(r.error); });
// Finished only when it is on the disk
const write = (store, act) => new Promise((yes, no) => { if (!works) return no(new Error('nothing is kept')); const t = db.transaction(store, 'readwrite'); act(t.objectStore(store)); t.oncomplete = () => yes(); t.onerror = t.onabort = () => no(t.error); });
export async function load() {
  const late = new Promise((_, no) => setTimeout(() => no(new Error('too slow')), 4000));
  try { return await Promise.race([late, (async () => { const d = await open(), t = d.transaction(['roms', 'things']), [roms, layout] = await Promise.all([ask(t.objectStore('roms').getAll()), ask(t.objectStore('things').get('layout'))]); db = d; return { roms, layout }; })()]).then((v) => { works = true; return v; }); }
  catch (e) { console.warn('keep', e); return { roms: [], layout: null }; }
}
export const saveLayout = (layout) => write('things', (s) => s.put(layout, 'layout')), saveRom = ({ id, name, bytes }) => write('roms', (s) => s.put({ id, name, bytes })), dropRom = (id) => write('roms', (s) => s.delete(id));
// Asks the browser not to clear this away when it is short of room
export const hold = () => navigator.storage?.persist?.().catch(() => {});
