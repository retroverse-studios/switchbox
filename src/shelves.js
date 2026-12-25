// Which cartridge is where: shelves, the drawers in them, and what is hidden. Plain data and plain functions, so node can test it.
// A layout is { shelves: [{ id, name, items }], drawers: { id: { name, items } }, hidden: [] }. An item is a cartridge's id, or a drawer's.
export const FIRST = 'retroverse', YOURS = 'yours', LIMIT = 47, DEEP = 48;   // a shelf holds 48, and the blank cartridge has the first place
const SETS = { 'two-voices': 'Two Voices', 'deep-six': 'The Deep Six', labs: 'Hands-on Labs', keepers: 'Keepers', fortune: 'The Fortune Machines' }, setDrawer = (set) => 'drawer-' + set;
export const isDrawer = (id) => id.startsWith('drawer-'), isOwn = (id) => id.startsWith('own-');
const word = (v, or) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 40) : or);
const unused = (start, has) => { let n = 1; while (has(start + n)) n++; return start + n; };

export const shelfOf = (l, id) => l.shelves.find((s) => s.id === id);
// Where a cartridge is: its shelf, and its drawer if it is in one. Nothing if it is hidden.
export function where(l, id) {
  const on = (item) => l.shelves.find((s) => s.items.includes(item)), s = on(id); if (s) return { shelf: s.id, drawer: null };
  const d = Object.keys(l.drawers).find((k) => l.drawers[k].items.includes(id)); return d ? { shelf: on(d)?.id, drawer: d } : null;
}
export const inside = (l, at) => (at.drawer ? l.drawers[at.drawer] : shelfOf(l, at.shelf));
// Every cartridge that is out, in order
export const all = (l) => l.shelves.flatMap((s) => s.items.flatMap((i) => (isDrawer(i) ? l.drawers[i].items : [i])));

function drop(l, id) { for (const b of [...l.shelves, ...Object.values(l.drawers)]) b.items = b.items.filter((i) => i !== id); l.hidden = l.hidden.filter((i) => i !== id); }
export function addShelf(l, name) { const s = { id: unused('shelf-', (i) => shelfOf(l, i)), name: word(name, 'Shelf ' + (l.shelves.length + 1)), items: [] }; l.shelves.push(s); return s; }
// Puts something on a shelf. A full one sends it to the next with the same name and a number, which is made if need be.
function put(l, shelf, item) {
  const base = shelf.name.replace(/ \d+$/, ''), n = +(shelf.name.match(/ (\d+)$/)?.[1] ?? 1); let s = shelf, i = n;
  while (s.items.length >= LIMIT) { const name = `${base} ${++i}`; s = l.shelves.find((x) => x.name === name) ?? addShelf(l, name); } s.items.push(item); return s;
}
// A cartridge with no place goes home: ours to the first shelf, or the drawer of its set, and your own to yours
function home(l, id, sets) {
  drop(l, id); const base = isOwn(id) ? YOURS : FIRST, name = isOwn(id) ? 'Your cartridges' : 'RetroVerse', set = sets[id], d = set && setDrawer(set);
  const shelf = () => shelfOf(l, base) ?? l.shelves.find((s) => s.items.length < LIMIT) ?? addShelf(l, name);
  if (d) { if (!l.drawers[d]) { l.drawers[d] = { name: SETS[set] ?? set, items: [] }; put(l, shelf(), d); } if (l.drawers[d].items.length < DEEP) { l.drawers[d].items.push(id); return; } }
  put(l, shelf(), id);
}
const setsOf = (games) => Object.fromEntries(games.filter((g) => g.set).map((g) => [g.id, g.set]));

// The shelves as they come. `games` is the list from games.json, and `own` the ids of your ROMs.
export const fresh = (games, own = []) => settle({ shelves: [{ id: FIRST, name: 'RetroVerse', items: [] }, { id: YOURS, name: 'Your cartridges', items: [] }], drawers: {}, hidden: [] }, games, own);
// Makes a sound layout from one that was kept, or came from a file: nothing twice, nothing unknown, and anything new put in its place
export function settle(was, games, own = []) {
  const known = new Set([...games.map((g) => g.id), ...own]), seen = new Set(), sets = setsOf(games), arr = (v) => (Array.isArray(v) ? v : []), take = (v) => arr(v).filter((i) => known.has(i) && !seen.has(i) && seen.add(i));
  const l = { shelves: [], drawers: {}, hidden: take(was?.hidden) }, drawers = was?.drawers && typeof was.drawers === 'object' ? was.drawers : {}, extra = [];
  for (const s of arr(was?.shelves)) {
    if (!s || typeof s.id !== 'string' || shelfOf(l, s.id)) continue; const items = [];
    for (const i of arr(s.items)) { if (typeof i !== 'string') continue; if (!isDrawer(i)) items.push(...take([i])); else if (Object.hasOwn(drawers, i) && drawers[i] && !l.drawers[i]) { l.drawers[i] = { name: word(drawers[i].name, 'Drawer'), items: take(drawers[i].items) }; extra.push(...l.drawers[i].items.splice(DEEP)); items.push(i); } }
    const spare = items.splice(LIMIT), shelf = { id: s.id, name: word(s.name, 'Shelf'), items }; l.shelves.push(shelf); if (spare.length) extra.push(...spare.map((i) => [i, shelf]));
  }
  if (!l.shelves.length) l.shelves.push({ id: FIRST, name: 'RetroVerse', items: [] });
  for (const e of extra) Array.isArray(e) ? put(l, e[1], e[0]) : home(l, e, sets); for (const id of known) if (!seen.has(id)) home(l, id, sets); return l;
}

// ---- What you can do. Each changes the layout it is given.
export const target = (l, at) => (at.shelf !== FIRST && shelfOf(l, at.shelf)) || shelfOf(l, YOURS) || l.shelves.find((s) => s.id !== FIRST) || addShelf(l, 'Your cartridges');
export function add(l, id, shelf) { drop(l, id); return put(l, shelf, id); }
export function newDrawer(l, shelf, name) { const id = unused('drawer-own-', (i) => l.drawers[i]); l.drawers[id] = { name: word(name, 'Drawer'), items: [] }; put(l, shelf, id); return id; }
// Moves to a shelf, or into a drawer. A drawer cannot go in a drawer, so its cartridges go in instead. Says how many did not fit.
export function move(l, ids, to) {
  let left = 0; if (!isDrawer(to)) { const s = shelfOf(l, to); if (!s) return ids.length; for (const id of ids) if (!s.items.includes(id)) { drop(l, id); put(l, s, id); } return 0; }
  const d = l.drawers[to]; if (!d) return ids.length; for (const id of ids.filter((i) => i !== to)) { const things = isDrawer(id) ? [...l.drawers[id].items] : [id]; for (const t of things) if (d.items.includes(t)) continue; else if (d.items.length >= DEEP) left++; else { drop(l, t); d.items.push(t); } if (isDrawer(id) && !l.drawers[id].items.length) { drop(l, id); delete l.drawers[id]; } } return left;
}
export function toFront(l, ids, at) { const b = inside(l, at); b.items = [...b.items.filter((i) => ids.includes(i)), ...b.items.filter((i) => !ids.includes(i))]; }
export function sort(l, at, name) { const b = inside(l, at); b.items = [...b.items].sort((x, y) => name(x).localeCompare(name(y), undefined, { numeric: true, sensitivity: 'base' })); }
export function hide(l, ids) { for (const id of ids) { const things = isDrawer(id) ? [...l.drawers[id].items] : [id]; drop(l, id); if (isDrawer(id)) delete l.drawers[id]; for (const t of things) { drop(l, t); l.hidden.push(t); } } }
export const show = (l, ids, games) => { for (const id of ids) home(l, id, setsOf(games)); };
export const forget = (l, id) => drop(l, id);
export function rename(l, id, name) { const b = isDrawer(id) ? l.drawers[id] : shelfOf(l, id); if (b) b.name = word(name, b.name); }
// Takes a shelf or a drawer away. What was on a shelf goes home. What was in a drawer goes on the shelf it was in.
export function remove(l, id, games) {
  if (isDrawer(id)) { const s = shelfOf(l, where(l, id).shelf), i = s.items.indexOf(id), things = l.drawers[id].items; s.items.splice(i, 1, ...things); delete l.drawers[id]; for (const x of s.items.splice(LIMIT)) put(l, s, x); return true; }
  if (l.shelves.length < 2) return false; const s = shelfOf(l, id); l.shelves = l.shelves.filter((x) => x !== s); const sets = setsOf(games);
  for (const i of s.items) if (isDrawer(i)) put(l, l.shelves[0], i); else home(l, i, sets); return true;
}

// ---- The file you can keep. It holds your ROMs too, because a web page may not remember where a file is on your computer.
const to64 = (b) => { let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s); }, from64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const okSize = (n) => n >= 1024 && n <= 1 << 20;
export async function idOf(bytes) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)); return 'own-' + [...h.subarray(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
export const pack = (layout, roms) => JSON.stringify({ switchbox: 1, saved: new Date().toISOString(), layout, roms: roms.map(({ id, name, bytes }) => ({ id, name, data: to64(bytes) })) });
// Reads one back. Nothing in it is trusted: each ROM gets its id from its own bytes.
export async function unpack(text) {
  let f; try { f = JSON.parse(text); } catch { throw new Error('not a shelf'); } if (f?.switchbox !== 1 || !Array.isArray(f.layout?.shelves)) throw new Error('not a shelf');
  const roms = [], ids = new Map(); for (const r of Array.isArray(f.roms) ? f.roms : []) { try { const bytes = from64(r.data); if (!okSize(bytes.length)) continue; const id = await idOf(bytes); if (typeof r.id === 'string') ids.set(r.id, id); roms.push({ id, name: word(r.name, 'My cartridge'), bytes }); } catch { /* one spoiled ROM does not lose the rest */ } }
  const fix = (v) => (Array.isArray(v) ? v.map((i) => ids.get(i) ?? i) : []), layout = { shelves: f.layout.shelves.map((s) => ({ ...s, items: fix(s?.items) })), drawers: Object.fromEntries(Object.entries(f.layout.drawers ?? {}).map(([k, d]) => [k, { ...d, items: fix(d?.items) }])), hidden: fix(f.layout.hidden) }; return { layout, roms };
}
// A name from a file's name: "Night_Driver (1980) [!].bin" is Night Driver
export function nameOf(file) { let n = file.replace(/\.[^.]*$/, '').replace(/_+/g, ' ').replace(/\s*[([].*$/, ''); if (!/\s/.test(n.trim())) n = n.replace(/-+/g, ' '); n = n.replace(/^(.*), (The|A|An)$/i, '$2 $1').replace(/\s+/g, ' ').trim(); return n.slice(0, 40).trim() || 'My cartridge'; }
