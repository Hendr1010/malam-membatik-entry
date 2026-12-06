// workshop.js — paints the batik workshop: walls, dusk window, table, dye vat, drying line.
// Every brush stroke is drawn with canvas paths; no image files, no network.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function parang(ctx, x, y, w, h, colour, seed) {
  // Classic diagonal parang motif, drawn as rows of S-curves.
  const rnd = mulberry32(seed);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = colour; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let row = -1; row < h / 26 + 1; row++) {
    for (let col = -1; col < w / 44 + 1; col++) {
      const cx = x + col * 44 + (row % 2) * 22;
      const cy = y + row * 26;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.bezierCurveTo(cx + 14, cy + 4, cx + 30, cy + 10, cx + 40, cy + 22);
      ctx.stroke();
      if (rnd() > 0.6) { ctx.beginPath(); ctx.arc(cx + 20, cy + 12, 2.5, 0, Math.PI * 2); ctx.fillStyle = colour; ctx.fill(); }
    }
  }
  ctx.restore();
}

function bananaLeaf(ctx, x, y, len, angle, colour) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.22, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.22, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(len - 4, 0); ctx.stroke();
  ctx.restore();
}

export function paintWorkshop(ctx, state) {
  const W = 1280, H = 720;
  // --- back wall ---
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#4a2c17'); wall.addColorStop(0.6, '#5d3a20'); wall.addColorStop(1, '#3a2210');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, 560);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
  for (let y = 70; y < 560; y += 70) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // --- floor ---
  const floor = ctx.createLinearGradient(0, 560, 0, H);
  floor.addColorStop(0, '#6b4423'); floor.addColorStop(1, '#3d2410');
  ctx.fillStyle = floor; ctx.fillRect(0, 560, W, H - 560);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x - 40, H); ctx.stroke(); }

  // --- dusk window (the focal point) ---
  const sky = ctx.createLinearGradient(0, 80, 0, 300);
  sky.addColorStop(0, '#7a4a8a'); sky.addColorStop(0.55, '#e2703a'); sky.addColorStop(1, '#f7b733');
  ctx.fillStyle = sky; ctx.fillRect(440, 80, 260, 220);
  ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(620, 255, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,243,196,0.35)'; ctx.beginPath(); ctx.arc(620, 255, 40, 0, Math.PI * 2); ctx.fill();
  bananaLeaf(ctx, 448, 300, 150, -0.45, '#2d4a22');
  bananaLeaf(ctx, 692, 300, 170, -2.65, '#24401d');
  bananaLeaf(ctx, 600, 300, 100, -1.5, '#33512a');
  ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 12;
  ctx.strokeRect(434, 74, 272, 232);
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(570, 80); ctx.lineTo(570, 300); ctx.moveTo(440, 190); ctx.lineTo(700, 190); ctx.stroke();
  // warm light spilling from the window
  const spill = ctx.createLinearGradient(440, 300, 440, 560);
  spill.addColorStop(0, 'rgba(247,183,51,0.20)'); spill.addColorStop(1, 'rgba(247,183,51,0)');
  ctx.fillStyle = spill; ctx.fillRect(430, 300, 280, 260);

  // --- hanging batik panels ---
  ctx.fillStyle = '#1d3a6e'; ctx.fillRect(52, 92, 120, 180);
  parang(ctx, 52, 92, 120, 180, '#d8c690', 7);
  ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 5; ctx.strokeRect(52, 92, 120, 180);
  ctx.fillStyle = '#7a4a22'; ctx.fillRect(1080, 92, 110, 160);
  parang(ctx, 1080, 92, 110, 160, '#f2ddab', 21);
  ctx.strokeStyle = '#2a1a0c'; ctx.lineWidth = 5; ctx.strokeRect(1080, 92, 110, 160);

  // --- drying line with cloths (top right) ---
  ctx.strokeStyle = '#1c1108'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(750, 150); ctx.lineTo(1240, 132); ctx.stroke();
  drawHangingCloth(ctx, 800, 148, 90, 110, '#efe3c2', null);
  drawHangingCloth(ctx, 930, 145, 90, 110, '#2c4f8a', 'parang');
  if (state.clothOnLine) {
    drawHangingCloth(ctx, 1060, 141, 100, 120, '#1d3a6e', 'parang');
  }

  // --- door (right edge) where Pak Darma arrives ---
  ctx.fillStyle = '#33200f'; ctx.fillRect(1216, 210, 64, 350);
  ctx.fillStyle = '#120a04'; ctx.fillRect(1226, 222, 44, 330);
  ctx.fillStyle = '#c89b4a'; ctx.beginPath(); ctx.arc(1232, 390, 4, 0, Math.PI * 2); ctx.fill();

  // --- shelf with radio ---
  ctx.fillStyle = '#4a2c14'; ctx.fillRect(1000, 318, 200, 12);
  ctx.fillStyle = '#8a5a2a'; ctx.fillRect(1050, 282, 70, 36); // radio body
  ctx.fillStyle = '#f7e8c2'; ctx.beginPath(); ctx.arc(1068, 300, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1a08'; ctx.fillRect(1090, 292, 22, 16);
  ctx.strokeStyle = '#d8c690'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(1112, 284); ctx.lineTo(1136, 258); ctx.stroke();
  if (state.radioOn) {
    ctx.strokeStyle = 'rgba(255,217,138,0.9)'; ctx.lineWidth = 2;
    for (const r of [14, 22, 30]) { ctx.beginPath(); ctx.arc(1068, 300, r, -0.9, 0.9); ctx.stroke(); }
  }
  ctx.fillStyle = '#5d7a3a'; ctx.beginPath(); ctx.arc(1160, 300, 14, 0, Math.PI * 2); ctx.fill(); // small pot
  ctx.fillStyle = '#3f5a26'; ctx.beginPath(); ctx.arc(1160, 288, 18, Math.PI, 0); ctx.fill();

  // --- work table ---
  ctx.fillStyle = '#7a4a22'; ctx.fillRect(90, 430, 560, 22);
  ctx.fillStyle = '#5d3413'; ctx.fillRect(110, 452, 18, 108); ctx.fillRect(612, 452, 18, 108);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(90, 452, 560, 8);
  // white cloth on the table (or its patterned / dyed form)
  if (!state.clothTaken) drawTableCloth(ctx, 430, 448, state.clothStage);
  // canting tool + wax pot
  if (!state.cantingTaken) drawCanting(ctx, 300, 462);
  ctx.fillStyle = '#c89b4a'; ctx.beginPath(); ctx.arc(352, 472, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7e8c2'; ctx.beginPath(); ctx.arc(352, 470, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a2a'; ctx.fillRect(392, 462, 26, 18); // small bowl

  // --- indigo dye vat ---
  const vat = ctx.createLinearGradient(830, 400, 990, 560);
  vat.addColorStop(0, '#6b4423'); vat.addColorStop(1, '#4a2c14');
  ctx.fillStyle = vat;
  ctx.beginPath(); ctx.moveTo(830, 420); ctx.lineTo(990, 420); ctx.lineTo(970, 560); ctx.lineTo(850, 560); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#16305e'; ctx.beginPath(); ctx.ellipse(910, 422, 78, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c5aa0'; ctx.beginPath(); ctx.ellipse(910, 420, 66, 11, 0, 0, Math.PI * 2); ctx.fill();
  if (state.dipping) {
    ctx.fillStyle = '#2c5aa0';
    ctx.beginPath(); ctx.ellipse(910, 400, 60, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#efe3c2'; ctx.fillRect(880, 372, 60, 34);
    parang(ctx, 880, 372, 60, 34, '#1d3a6e', 3);
  }
  // steam curls
  ctx.strokeStyle = 'rgba(240,240,255,0.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [sx, ph] of [[880, 0], [910, 2], [940, 1]]) {
    ctx.beginPath();
    ctx.moveTo(sx, 405);
    ctx.bezierCurveTo(sx - 8, 385 - ph * 4, sx + 8, 368 - ph * 4, sx - 4, 348 - ph * 4);
    ctx.stroke();
  }
  ctx.strokeStyle = '#c89b4a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(960, 400); ctx.lineTo(1000, 360); ctx.stroke(); // ladle

  // --- stool + cat Kembang ---
  ctx.fillStyle = '#5d3413'; ctx.fillRect(96, 520, 90, 10);
  ctx.fillRect(104, 530, 10, 40); ctx.fillRect(168, 530, 10, 40);
  drawCat(ctx, 140, 500, state.catPetted);

  // --- scattered batik scraps on the floor ---
  ctx.fillStyle = '#1d3a6e'; ctx.fillRect(700, 600, 46, 30);
  parang(ctx, 700, 600, 46, 30, '#d8c690', 11);
  ctx.fillStyle = '#7a4a22'; ctx.fillRect(760, 612, 40, 26);
}

export function drawHangingCloth(ctx, x, y, w, h, base, motif) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  if (motif === 'parang') parang(ctx, x, y, w, h, base === '#2c4f8a' ? '#d8c690' : '#f2ddab', 5);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#c89b4a';
  ctx.beginPath(); ctx.arc(x + 8, y - 2, 4, 0, Math.PI * 2); ctx.arc(x + w - 8, y - 2, 4, 0, Math.PI * 2); ctx.fill();
}

export function drawTableCloth(ctx, x, y, stage) {
  // stage 0: plain white, 1: waxed parang lines, 2: indigo-dyed
  if (stage === 0) { ctx.fillStyle = '#f4ead0'; ctx.fillRect(x, y, 130, 52); }
  else if (stage === 1) { ctx.fillStyle = '#f4ead0'; ctx.fillRect(x, y, 130, 52); parang(ctx, x, y, 130, 52, '#8a6a2a', 9); }
  else { ctx.fillStyle = '#1d3a6e'; ctx.fillRect(x, y, 130, 52); parang(ctx, x, y, 130, 52, '#e8dcc0', 9); }
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 130, 52);
}

export function drawCanting(ctx, x, y) {
  ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, y + 8); ctx.lineTo(x + 18, y - 6); ctx.stroke();
  ctx.fillStyle = '#c89b4a'; ctx.beginPath(); ctx.arc(x + 24, y - 8, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a5a2a'; ctx.beginPath(); ctx.arc(x + 24, y - 8, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c89b4a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 30, y - 4); ctx.quadraticCurveTo(x + 38, y + 4, x + 34, y + 12); ctx.stroke();
}

export function drawCat(ctx, x, y, petted) {
  // Kembang the ginger cat, curled asleep on the stool — tail lifts when petted.
  ctx.fillStyle = '#d98a3a';
  ctx.beginPath(); ctx.ellipse(x, y, 34, 16, 0, 0, Math.PI * 2); ctx.fill(); // body
  ctx.beginPath(); ctx.arc(x - 26, y - 8, 13, 0, Math.PI * 2); ctx.fill(); // head
  ctx.beginPath(); ctx.moveTo(x - 36, y - 18); ctx.lineTo(x - 32, y - 28); ctx.lineTo(x - 26, y - 18); ctx.fill(); // ear
  ctx.beginPath(); ctx.moveTo(x - 22, y - 20); ctx.lineTo(x - 18, y - 28); ctx.lineTo(x - 14, y - 18); ctx.fill(); // ear
  ctx.strokeStyle = '#d98a3a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 30, y + 4);
  if (petted) ctx.quadraticCurveTo(x + 52, y - 14, x + 46, y - 34);
  else ctx.quadraticCurveTo(x + 52, y + 10, x + 40, y + 2);
  ctx.stroke();
  ctx.strokeStyle = '#5d3413'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 32, y - 8); ctx.lineTo(x - 20, y - 8); ctx.stroke(); // closed eye
  if (petted) {
    ctx.fillStyle = '#fff'; ctx.font = '16px Georgia'; ctx.fillText('♪', x + 40, y - 40);
  }
}
