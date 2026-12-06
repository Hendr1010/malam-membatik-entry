// dialogue.js — the dialogue bar: speaker name, typewriter text, click-to-finish.
export class Dialogue {
  constructor(speakerEl, textEl, nextEl) {
    this.speakerEl = speakerEl;
    this.textEl = textEl;
    this.nextEl = nextEl;
    this.timer = null;
    this.full = '';
    this.shown = 0;
    this.queue = [];
    this.busy = false;
  }

  say(speaker, text) {
    this.queue.push([speaker, text]);
    if (!this.busy) this.nextLine();
  }

  nextLine() {
    const line = this.queue.shift();
    if (!line) { this.busy = false; this.nextEl.style.visibility = 'hidden'; return; }
    this.busy = true;
    this.speakerEl.textContent = line[0];
    this.full = line[1];
    this.shown = 0;
    this.textEl.textContent = '';
    this.nextEl.style.visibility = 'visible';
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.shown = Math.min(this.full.length, this.shown + 2);
      this.textEl.textContent = this.full.slice(0, this.shown);
      if (this.shown >= this.full.length) { clearInterval(this.timer); this.timer = null; }
    }, 24);
  }

  // Clicking the bar finishes the current line, or advances to the next queued line.
  advance() {
    if (this.timer) {
      clearInterval(this.timer); this.timer = null;
      this.textEl.textContent = this.full; this.shown = this.full.length;
      return;
    }
    this.nextLine();
  }

  clear() {
    clearInterval(this.timer); this.timer = null;
    this.queue = []; this.busy = false; this.textEl.textContent = '';
  }
}
