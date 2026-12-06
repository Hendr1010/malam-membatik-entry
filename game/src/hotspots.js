// hotspots.js — the clickable places in the workshop: what they are, where they sit,
// what the cursor promises, and when each one answers.
export const HOTSPOTS = [
  { id: 'canting', label: 'Canting', verb: 'Ambil canting', x: 300, y: 462, r: 42, walkTo: 380,
    active: (s) => !s.cantingTaken && s.stage === 0 },
  { id: 'kain', label: 'Kain putih', verb: 'Malamkan kain', x: 495, y: 474, r: 62, walkTo: 560,
    active: (s) => s.stage === 0 },
  { id: 'vat', label: 'Tong nila', verb: 'Celup ke nila', x: 910, y: 460, r: 80, walkTo: 830,
    active: (s) => s.stage === 1 },
  { id: 'line', label: 'Tali jemuran', verb: 'Jemur kain', x: 1110, y: 190, r: 70, walkTo: 1010,
    active: (s) => s.stage === 2 },
  { id: 'darma', label: 'Pak Darma', verb: 'Beri batik', x: 1200, y: 420, r: 60, walkTo: 1080,
    active: (s) => s.stage === 3 },
  { id: 'cat', label: 'Kembang si kucing', verb: 'Elus Kembang', x: 140, y: 500, r: 46, walkTo: 240,
    active: () => true },
  { id: 'radio', label: 'Radio tua', verb: 'Putar radio', x: 1085, y: 300, r: 40, walkTo: 980,
    active: () => true },
  { id: 'window', label: 'Jendela senja', verb: 'Lihat senja', x: 570, y: 190, r: 70, walkTo: 620,
    active: () => true },
];

export function hotspotAt(state, px, py) {
  for (const h of HOTSPOTS) {
    if (!h.active(state)) continue;
    const dx = px - h.x, dy = py - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

export function drawHotspotHints(ctx, state, hoverId, timeMs) {
  // Persistent soft rings + label chips, so the three main hotspots always look usable,
  // and a brighter pulse on the one the story needs right now.
  const main = ['canting', 'kain', 'vat', 'line', 'darma'];
  for (const h of HOTSPOTS) {
    if (!h.active(state)) continue;
    const isMain = main.includes(h.id);
    const isNext = nextHotspotId(state) === h.id;
    const pulse = 0.55 + 0.35 * Math.sin(timeMs / 450 + h.x);
    ctx.save();
    ctx.strokeStyle = h.id === hoverId ? '#ffd98a' : (isNext ? `rgba(255,217,138,${pulse})` : 'rgba(255,217,138,0.35)');
    ctx.lineWidth = h.id === hoverId ? 3.5 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(h.x, h.y, h.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    if (isMain) {
      ctx.font = 'italic 14px Georgia';
      const w = ctx.measureText(h.label).width + 16;
      ctx.fillStyle = 'rgba(24,12,5,0.85)';
      ctx.beginPath(); ctx.roundRect(h.x - w / 2, h.y + h.r * 0.82 + 4, w, 22, 6); ctx.fill();
      ctx.fillStyle = '#ffe9ad'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(h.label, h.x, h.y + h.r * 0.82 + 15);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();
  }
}

export function nextHotspotId(state) {
  if (state.stage === 0) return state.cantingTaken ? 'kain' : 'canting';
  if (state.stage === 1) return 'vat';
  if (state.stage === 2) return 'line';
  if (state.stage === 3) return 'darma';
  return null;
}
