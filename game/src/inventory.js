// inventory.js — Ningrum's bag: two slots, painted mini-icons, keyboard selection.
// The strip always shows two objects, so the game reads as a point-and-click at a glance.
import { parang } from './workshop.js';

const ITEMS = {
  canting: { name: 'Canting', paint: paintCantingIcon },
  kain: { name: 'Kain Putih', paint: paintClothIcon },
  kainPola: { name: 'Kain Berpola', paint: paintClothIcon },
  kainNila: { name: 'Kain Nila', paint: paintClothIcon },
};

function paintCantingIcon(ctx) {
  ctx.fillStyle = '#2e1c0d'; ctx.fillRect(0, 0, 44, 44);
  ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(8, 34); ctx.lineTo(30, 14); ctx.stroke();
  ctx.fillStyle = '#c89b4a'; ctx.beginPath(); ctx.arc(33, 11, 6, 0, Math.PI * 2); ctx.fill();
}

function paintClothIcon(ctx, variant) {
  if (variant === 'kainNila') { ctx.fillStyle = '#1d3a6e'; ctx.fillRect(0, 0, 44, 44); parang(ctx, 0, 0, 44, 44, '#e8dcc0', 9); }
  else if (variant === 'kainPola') { ctx.fillStyle = '#f4ead0'; ctx.fillRect(0, 0, 44, 44); parang(ctx, 0, 0, 44, 44, '#8a6a2a', 9); }
  else { ctx.fillStyle = '#f4ead0'; ctx.fillRect(0, 0, 44, 44); ctx.strokeStyle = '#b8a888'; ctx.lineWidth = 2; ctx.strokeRect(4, 4, 36, 36); ctx.beginPath(); ctx.moveTo(4, 22); ctx.lineTo(40, 14); ctx.moveTo(4, 32); ctx.lineTo(40, 24); ctx.stroke(); }
}

export class Inventory {
  constructor(slotsEl) {
    this.slotsEl = slotsEl;
    this.selected = 0;
    this.slots = ['canting', 'kain'];
  }

  // The cloth transforms as the story advances; the canting stays in slot one.
  setCloth(variant) {
    this.slots[1] = variant;
    this.render();
  }

  render() {
    this.slotsEl.innerHTML = '';
    this.slots.forEach((id, i) => {
      const item = ITEMS[id];
      const div = document.createElement('div');
      div.className = 'slot' + (i === this.selected ? ' sel' : '');
      const cv = document.createElement('canvas');
      cv.width = 44; cv.height = 44;
      item.paint(cv.getContext('2d'), id);
      const label = document.createElement('span');
      label.innerHTML = `<span class="key">${i + 1}</span>${item.name}`;
      div.append(cv, label);
      div.addEventListener('click', () => { this.selected = i; this.render(); });
      this.slotsEl.appendChild(div);
    });
  }

  select(i) {
    if (i >= 0 && i < this.slots.length) { this.selected = i; this.render(); }
  }
}
