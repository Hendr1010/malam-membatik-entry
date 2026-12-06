// main.js — boots Malam Membatik: the render loop, mouse + keyboard input,
// Ningrum's walk-to-hotspot movement, and the start / play / win screens.
import { paintWorkshop } from './workshop.js';
import { drawNingrum, drawDarma } from './ningrum.js';
import { HOTSPOTS, hotspotAt, drawHotspotHints } from './hotspots.js';
import { freshState, useHotspot, idleLine, OBJECTIVES } from './story.js';
import { Dialogue } from './dialogue.js';
import { Inventory } from './inventory.js';
import { Sounds } from './sounds.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dialogue = new Dialogue(
  document.getElementById('speaker'),
  document.getElementById('dlgtext'),
  document.getElementById('dlgnext'),
);
const inventory = new Inventory(document.getElementById('slots'));
const sounds = new Sounds();
const objectiveEl = document.getElementById('objective');
const dotsEl = document.getElementById('stagedots');
const hoverEl = document.getElementById('hoverlabel');
const startOverlay = document.getElementById('startoverlay');
const winOverlay = document.getElementById('winoverlay');

let state = freshState();
let screen = 'start'; // start | play | win
let ningrumX = 640;
let ningrumFacing = 1;
let walkTarget = null;   // { x, hotspot } while walking
let walkPhase = null;
let hover = null;
let mouse = { x: 0, y: 0 };

function refreshHud() {
  objectiveEl.textContent = OBJECTIVES[Math.min(state.stage, 4)];
  [...dotsEl.children].forEach((d, i) => d.classList.toggle('on', i < state.stage));
}

function say(speaker, text) { dialogue.say(speaker, text); }

function startGame() {
  sounds.ensure();
  startOverlay.classList.add('hidden');
  screen = 'play';
  inventory.render();
  refreshHud();
  say('Ningrum', idleLine(state));
}

function restart() {
  state = freshState();
  ningrumX = 640; walkTarget = null; walkPhase = null;
  winOverlay.classList.add('hidden');
  inventory.setCloth('kain');
  inventory.selected = 0; inventory.render();
  dialogue.clear();
  screen = 'play';
  refreshHud();
  say('Ningrum', idleLine(state));
}

function arriveAt(hotspot) {
  const result = useHotspot(state, hotspot.id);
  if (hotspot.id === 'canting') sounds.pickUp();
  if (hotspot.id === 'kain') sounds.wax();
  if (hotspot.id === 'vat') sounds.dip();
  if (hotspot.id === 'cat') sounds.meow();
  if (hotspot.id === 'radio') { if (state.radioOn) sounds.startRadio(); else sounds.stopRadio(); }
  if (result.done) {
    dialogue.clear();
    state.walked += 1;
    if (hotspot.id === 'kain') inventory.setCloth('kainPola');
    if (hotspot.id === 'vat') inventory.setCloth('kainNila');
    if (hotspot.id === 'line') inventory.setCloth('kainNila');
    refreshHud();
  }
  say(result.say[0], result.say[1]);
  if (result.won) {
    sounds.gong();
    sounds.stopRadio();
    setTimeout(() => { screen = 'win'; winOverlay.classList.remove('hidden'); }, 2200);
  }
}

function onSceneClick(px, py) {
  if (screen !== 'play') return;
  sounds.ensure();
  const h = hotspotAt(state, px, py);
  if (!h) {
    // Walk toward the click, then look around: a small flavour line.
    walkTarget = { x: Math.max(120, Math.min(1180, px)), hotspot: null };
    return;
  }
  walkTarget = { x: h.walkTo, hotspot: h };
}

function update(dt) {
  if (walkTarget) {
    const dx = walkTarget.x - ningrumX;
    const step = 260 * dt;
    ningrumFacing = dx >= 0 ? 1 : -1;
    walkPhase = (walkPhase === null ? 0 : walkPhase) + dt * 9;
    if (Math.abs(dx) <= step) {
      ningrumX = walkTarget.x;
      const h = walkTarget.hotspot;
      walkTarget = null; walkPhase = null;
      if (h) arriveAt(h);
    } else {
      ningrumX += Math.sign(dx) * step;
      if (Math.floor(ningrumX / 40) !== Math.floor((ningrumX - Math.sign(dx) * step) / 40)) sounds.step();
    }
  }
}

function render(timeMs) {
  ctx.clearRect(0, 0, 1280, 720);
  paintWorkshop(ctx, state);
  if (state.darmaHere && state.stage >= 3) drawDarma(ctx, 1200, 470);
  drawNingrum(ctx, ningrumX, 560, walkPhase, ningrumFacing);
  if (screen === 'play') drawHotspotHints(ctx, state, hover ? hover.id : null, timeMs);
  // walking dust
  if (walkPhase !== null) {
    ctx.fillStyle = 'rgba(220,190,140,0.25)';
    ctx.beginPath(); ctx.ellipse(ningrumX, 562, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
  }
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (screen === 'play') update(dt);
  render(now);
  requestAnimationFrame(loop);
}

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * (1280 / r.width);
  mouse.y = (e.clientY - r.top) * (720 / r.height);
  hover = screen === 'play' ? hotspotAt(state, mouse.x, mouse.y) : null;
  canvas.style.cursor = hover ? 'pointer' : 'default';
  if (hover) {
    hoverEl.textContent = hover.verb;
    hoverEl.style.left = mouse.x + 'px';
    hoverEl.style.top = mouse.y + 'px';
    hoverEl.classList.remove('hidden');
  } else hoverEl.classList.add('hidden');
});
canvas.addEventListener('mouseleave', () => { hover = null; hoverEl.classList.add('hidden'); });
canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  onSceneClick((e.clientX - r.left) * (1280 / r.width), (e.clientY - r.top) * (720 / r.height));
});
document.getElementById('dialogue').addEventListener('click', () => dialogue.advance());
document.getElementById('startbtn').addEventListener('click', startGame);
document.getElementById('againbtn').addEventListener('click', restart);
window.addEventListener('keydown', (e) => {
  if (screen !== 'play') return;
  if (e.key === '1') inventory.select(0);
  if (e.key === '2') inventory.select(1);
  if (e.key === 'm' || e.key === 'M') sounds.toggleMute();
  if (e.key === 'r' || e.key === 'R') restart();
  if (e.key === 'Escape') dialogue.advance();
});

// Test handle for screenshot runs: real state, real hotspot centres — no rendering shortcuts.
window.__malam = {
  get state() { return state; },
  get screen() { return screen; },
  hotspots: HOTSPOTS.map((h) => ({ id: h.id, x: h.x, y: h.y, active: h.active(state) })),
  start: startGame,
};

inventory.render();
refreshHud();
requestAnimationFrame(loop);
