// engine.js — the runtime of The Stolen Minute: walking, hotspots,
// dialogue playback, inventory and combinations, journal, hints,
// chapter cards, saving. It owns no story; story.js feeds it.

import { paintRoom, drawFigure, drawPortrait, FLOOR } from './art.js';
import { sfx, startRain, startMusic, toggleMute, unlockAudio } from './audio.js';
import { ITEMS, ROOMS, ROOM_ORDER, LINES, ACTIONS, QUESTS, HINTS, CLUES, COMBINES, CHAPTER_CARDS, canEnter, npcsFor, pressBook, turnValve } from './story.js';

const SAVE_KEY = 'stolen_minute_save_v1';
const $ = id => document.getElementById(id);

export function defaultState() {
  return {
    room: 'gate', inventory: [], clues: [], lang: 'en',
    flags: {}, shelfDone: [], valves: [0, 0, 0], valveSum: 0,
    hintsUsed: 0, startedAt: Date.now(), chapterShown: 0, won: false
  };
}

export function makeState(raw) {
  const st = Object.assign(defaultState(), raw || {});
  st.has = item => st.inventory.includes(item);
  return st;
}

export class Engine {
  constructor() {
    this.st = makeState();
    this.canvas = $('scene');
    this.ctx2d = this.canvas.getContext('2d');
    this.ada = { x: 480, facing: 1, phase: 0, moving: false, target: 480, pending: null };
    this.hover = null;
    this.selected = null;
    this.dlg = { queue: [], idx: 0, typing: null, full: '', shown: 0, done: null, active: false };
    this.highlightUntil = 0;
    this.mouse = { x: 0, y: 0 };
    this.lastTs = 0;
    this.bindUi();
  }

  // ---------------------------------------------------------- state io
  save() {
    try {
      const { has, ...plain } = this.st;
      localStorage.setItem(SAVE_KEY, JSON.stringify(plain));
    } catch (e) { /* private mode: play on without saving */ }
  }
  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      this.st = makeState(JSON.parse(raw));
      return true;
    } catch (e) { return false; }
  }
  hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
  clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

  t(obj) { return obj ? (obj[this.st.lang] || obj.en) : ''; }

  // ---------------------------------------------------------- ui bind
  bindUi() {
    const cv = this.canvas;
    cv.addEventListener('mousemove', e => {
      const p = this.toScene(e);
      this.mouse = p;
      this.hover = this.spotAt(p.x, p.y);
      this.updateCursor();
      const lab = $('hotLabel');
      if (this.hover && !this.dlg.active) {
        const icon = { look: '👁 ', hand: '✋ ', talk: '💬 ' }[this.hover.cursor] || '';
        lab.textContent = icon + this.t(this.hover.label);
        lab.style.display = 'block';
        const v = this.view || { s: 1, ox: 0, oy: 0 };
        lab.style.left = (v.ox + p.x * v.s) + 'px';
        lab.style.top = (v.oy + p.y * v.s) + 'px';
      } else lab.style.display = 'none';
    });
    cv.addEventListener('click', e => {
      unlockAudio();
      if (this.dlg.active) { this.advanceDialogue(); return; }
      const p = this.toScene(e);
      const spot = this.spotAt(p.x, p.y);
      if (spot) this.walkTo(spot.stand != null ? spot.stand : p.x, () => this.runSpot(spot, 'use'));
      else this.walkTo(p.x, null);
    });
    cv.addEventListener('contextmenu', e => {
      e.preventDefault();
      if (this.dlg.active) return;
      const p = this.toScene(e);
      const spot = this.spotAt(p.x, p.y);
      if (spot) this.walkTo(spot.stand != null ? spot.stand : p.x, () => this.runSpot(spot, 'look'));
    });
    $('dialogue').addEventListener('click', () => { if (this.dlg.active) this.advanceDialogue(); });
    window.addEventListener('keydown', e => {
      if (e.code === 'Space') { e.preventDefault(); this.flashHotspots(); }
      if (e.code === 'Enter' && this.dlg.active) this.advanceDialogue();
    });
    $('btnHighlight').addEventListener('click', () => this.flashHotspots());
    $('btnJournal').addEventListener('click', () => this.openJournal());
    $('btnHint').addEventListener('click', () => this.openHint());
    $('btnSound').addEventListener('click', e => { unlockAudio(); e.target.textContent = toggleMute() ? '🔇 Sound' : '🔊 Sound'; });
    $('btnLang').addEventListener('click', () => { this.st.lang = this.st.lang === 'en' ? 'id' : 'en'; this.save(); this.refreshChrome(); this.renderInventory(); });
    $('btnMenu').addEventListener('click', () => { this.save(); $('titleOverlay').classList.add('open'); $('btnContinue').style.display = ''; });
    $('btnModalClose').addEventListener('click', () => $('modalOverlay').classList.remove('open'));
  }

  toScene(e) {
    const r = this.canvas.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const v = this.view || { s: r.width / 1280, ox: 0, oy: 0 };
    return { x: (px - v.ox) / v.s, y: (py - v.oy) / v.s };
  }
  spotAt(x, y) {
    const room = ROOMS[this.st.room];
    const spots = room.hotspots.filter(s => this.spotVisible(s));
    for (let i = spots.length - 1; i >= 0; i--) {
      const s = spots[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
    }
    return null;
  }
  spotVisible(s) {
    if (s.id === 'glove') return !this.st.has('glove');
    if (s.id === 'niche') return true;
    if (s.id === 'tomas' && this.st.room === 'belfry') return this.st.has('crest') || this.st.flags.crestMade;
    if (s.id.startsWith('book:')) return !this.st.flags.gearTaken || true;
    return true;
  }
  updateCursor() {
    const c = this.hover ? this.hover.cursor : null;
    this.canvas.style.cursor = c === 'look' ? 'zoom-in' : c === 'talk' ? 'pointer' : c === 'hand' ? 'pointer' : 'crosshair';
  }
  flashHotspots() { this.highlightUntil = performance.now() + 2400; sfx.click(); }

  // ---------------------------------------------------------- walking
  walkTo(x, pending) {
    this.ada.target = Math.max(40, Math.min(1240, x));
    this.ada.pending = pending;
    this.ada.moving = true;
    if (Math.abs(this.ada.target - this.ada.x) > 4) this.ada.facing = this.ada.target > this.ada.x ? 1 : -1;
  }
  stepAda(dt) {
    if (!this.ada.moving) return;
    const dx = this.ada.target - this.ada.x;
    const step = 320 * dt;
    if (Math.abs(dx) <= step) {
      this.ada.x = this.ada.target;
      this.ada.moving = false;
      const p = this.ada.pending; this.ada.pending = null;
      if (p) p();
    } else {
      this.ada.x += Math.sign(dx) * step;
      this.ada.phase += dt * 2.6;
      if (Math.random() < dt * 6) sfx.step();
    }
  }

  // ---------------------------------------------------------- dialogue
  say(key, done) {
    const lines = LINES[key];
    if (!lines) { if (done) done(); return; }
    this.dlg.queue = lines; this.dlg.idx = 0; this.dlg.done = done || null; this.dlg.active = true;
    this.showLine();
  }
  showLine() {
    const line = this.dlg.queue[this.dlg.idx];
    if (!line) { this.endDialogue(); return; }
    $('dlgName').textContent = { ada: 'ADA MARLOWE', mabel: 'MABEL CRANE', tomas: 'TOMAS REED', thorn: 'ELIAS THORNE' }[line.who] || '';
    drawPortrait($('portraitCanvas').getContext('2d'), line.who);
    this.dlg.full = this.t(line);
    this.dlg.shown = 0;
    $('dlgText').textContent = '';
    clearInterval(this.dlg.typing);
    this.dlg.typing = setInterval(() => {
      this.dlg.shown += 2;
      $('dlgText').textContent = this.dlg.full.slice(0, this.dlg.shown);
      if (this.dlg.shown >= this.dlg.full.length) clearInterval(this.dlg.typing);
    }, 13);
  }
  advanceDialogue() {
    if (this.dlg.shown < this.dlg.full.length) {
      clearInterval(this.dlg.typing);
      this.dlg.shown = this.dlg.full.length;
      $('dlgText').textContent = this.dlg.full;
      return;
    }
    this.dlg.idx++;
    if (this.dlg.idx >= this.dlg.queue.length) this.endDialogue();
    else this.showLine();
  }
  endDialogue() {
    this.dlg.active = false;
    clearInterval(this.dlg.typing);
    const d = this.dlg.done; this.dlg.done = null;
    this.refreshChrome(); this.renderInventory(); this.save();
    if (d) d();
  }

  // ---------------------------------------------------------- ctx for story
  makeCtx() {
    const eng = this, st = this.st;
    return {
      st,
      say: (key, done) => eng.say(key, done),
      give: item => { if (!st.inventory.includes(item)) { st.inventory.push(item); sfx.pickup(); eng.toast(eng.t(ITEMS[item])); } },
      consume: item => { st.inventory = st.inventory.filter(i => i !== item); if (eng.selected === item) eng.selected = null; },
      has: item => st.inventory.includes(item),
      setFlag: (k, v) => { st.flags[k] = v === undefined ? true : v; },
      clue: key => { if (!st.clues.includes(key)) st.clues.push(key); },
      sfx: name => { if (sfx[name]) sfx[name](); },
      goto: room => eng.gotoRoom(room),
      finish: () => eng.finish(),
      selected: () => eng.selected
    };
  }

  runSpot(spot, mode) {
    const st = this.st;
    if (spot.id.startsWith('book:')) { pressBook(this.makeCtx(), spot.id.slice(5)); this.afterAction(); return; }
    if (spot.id.startsWith('valve:')) { turnValve(this.makeCtx(), Number(spot.id.slice(6))); this.afterAction(); return; }
    const fn = ACTIONS[this.st.room + ':' + spot.id];
    if (fn) { fn(this.makeCtx(), mode); this.afterAction(); }
  }
  afterAction() { this.refreshChrome(); this.renderInventory(); this.save(); }

  // ---------------------------------------------------------- rooms
  gotoRoom(roomId) {
    const chk = canEnter(roomId, this.st);
    if (!chk.ok) { this.say(chk.lines); return; }
    if (roomId === 'study') this.st.flags.studyOpen = true;
    if (roomId === 'workshop') this.st.flags.workshopOpen = true;
    if (roomId === 'belfry') this.st.flags.belfryOpen = true;
    this.st.room = roomId;
    this.ada.x = ROOMS[roomId].adaStart; this.ada.moving = false; this.ada.pending = null;
    this.selected = null;
    const ch = ROOMS[roomId].chapter;
    if (ch > this.st.chapterShown) {
      this.st.chapterShown = ch;
      this.showChapterCard(ch, () => this.refreshChrome());
    }
    if (roomId === 'gate') startRain();
    this.refreshChrome(); this.renderInventory(); this.save();
  }

  showChapterCard(ch, after) {
    const card = CHAPTER_CARDS[ch][this.st.lang] || CHAPTER_CARDS[ch].en;
    $('cardKicker').textContent = card[0];
    $('cardTitle').textContent = card[1];
    $('cardText').textContent = card[2];
    $('cardOverlay').classList.add('open');
    $('btnCardGo').onclick = () => { $('cardOverlay').classList.remove('open'); sfx.click(); if (after) after(); };
  }

  // ---------------------------------------------------------- chrome (hud)
  refreshChrome() {
    const st = this.st, room = ROOMS[st.room];
    $('chapterChip').textContent = (st.lang === 'id' ? 'BABAK ' : 'CHAPTER ') + room.chapter + '/3';
    $('roomTag').textContent = this.t(room.name);
    const q = QUESTS.find(q => !q.done(st));
    $('objective').textContent = q ? this.t(q) : '—';
    $('btnLang').textContent = st.lang.toUpperCase();
    const tabs = $('roomtabs');
    tabs.innerHTML = '';
    ROOM_ORDER.forEach((rid, i) => {
      const b = document.createElement('button');
      const open = canEnter(rid, st).ok;
      b.className = 'rtab ' + (rid === st.room ? 'current' : open ? 'unlocked' : 'locked');
      b.textContent = (i + 1) + '. ' + this.t(ROOMS[rid].name) + (open ? '' : ' 🔒');
      b.addEventListener('click', () => { if (rid !== st.room) { sfx.click(); this.gotoRoom(rid); } });
      tabs.appendChild(b);
    });
  }

  renderInventory() {
    const inv = $('inventory');
    inv.querySelectorAll('.slot').forEach(s => s.remove());
    for (let i = 0; i < 8; i++) {
      const slot = document.createElement('div');
      slot.className = 'slot';
      const item = this.st.inventory[i];
      if (item) {
        slot.innerHTML = ITEMS[item].svg + '<div class="tip">' + this.t(ITEMS[item]) + '</div>';
        if (this.selected === item) slot.classList.add('selected');
        slot.addEventListener('click', () => this.clickItem(item));
      }
      inv.appendChild(slot);
    }
  }

  clickItem(item) {
    unlockAudio();
    if (this.selected && this.selected !== item) {
      const combo = COMBINES.find(c => (c.a === this.selected && c.b === item) || (c.b === this.selected && c.a === item));
      if (combo) {
        const other = combo.a === item ? combo.b : combo.a;
        this.st.inventory = this.st.inventory.filter(i => i !== combo.a && i !== combo.b);
        combo.keep.forEach(k => { if (!this.st.inventory.includes(k)) this.st.inventory.push(k); });
        this.st.inventory.push(combo.make);
        if (combo.flag) this.st.flags[combo.flag] = true;
        this.selected = null;
        sfx.gear();
        this.say(combo.lines);
        this.afterAction();
        return;
      }
      this.say('noCombine');
      this.selected = null;
      this.renderInventory();
      return;
    }
    this.selected = this.selected === item ? null : item;
    sfx.click();
    this.renderInventory();
  }

  toast(text) {
    const el = $('toast');
    el.textContent = text;
    el.style.display = 'block';
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.style.display = 'none', 2100);
  }

  openJournal() {
    const body = $('modalBody');
    $('modalTitle').textContent = this.st.lang === 'id' ? 'Jurnal Detektif' : "Detective's Journal";
    if (!this.st.clues.length) body.innerHTML = '<p>—</p>';
    else body.innerHTML = this.st.clues.map(k => '<div class="clue">' + (CLUES[k] ? this.t(CLUES[k]) : k) + '</div>').join('');
    $('modalOverlay').classList.add('open');
    sfx.paper();
  }
  openHint() {
    const h = HINTS.find(h => h.when(this.st));
    this.st.hintsUsed++;
    $('modalTitle').textContent = this.st.lang === 'id' ? 'Petunjuk' : 'Hint';
    $('modalBody').innerHTML = '<div class="clue">' + (h ? this.t(h) : '—') + '</div>';
    $('modalOverlay').classList.add('open');
    this.save();
  }

  finish() {
    this.st.flags.gameWon = true;
    this.st.won = true;
    this.save();
    sfx.victory();
    const mins = Math.max(1, Math.round((Date.now() - this.st.startedAt) / 60000));
    $('cardKicker').textContent = this.st.lang === 'id' ? 'KASUS DITUTUP' : 'CASE CLOSED';
    $('cardTitle').textContent = this.st.lang === 'id' ? 'Lonceng Abad Berbunyi' : 'The Century Bell Rings';
    $('cardText').textContent = (this.st.lang === 'id'
      ? 'Blackmoor menyambut tahun 1900 dengan Penjaganya ditemukan, utang yang diakui, dan menit yang kembali. Waktu penyelesaian: '
      : 'Blackmoor greets 1900 with its Keeper found, a debt confessed, and a minute returned. Time: ') + mins + (this.st.lang === 'id' ? ' menit • Petunjuk dipakai: ' : ' min • Hints used: ') + this.st.hintsUsed;
    $('cardOverlay').classList.add('open');
    $('btnCardGo').textContent = this.st.lang === 'id' ? 'MENU UTAMA' : 'TITLE SCREEN';
    $('btnCardGo').onclick = () => { $('cardOverlay').classList.remove('open'); this.clearSave(); $('titleOverlay').classList.add('open'); };
  }

  // ---------------------------------------------------------- render loop
  frame(ts) {
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000 || 0.016);
    this.lastTs = ts;
    this.stepAda(dt);
    const ctx = this.ctx2d, st = this.st;
    // fit the 1280x720 scene into the stage with a uniform scale, so
    // circles stay circles on any window shape
    const cw = this.canvas.clientWidth || 1280, ch = this.canvas.clientHeight || 720;
    if (this.canvas.width !== cw || this.canvas.height !== ch) { this.canvas.width = cw; this.canvas.height = ch; }
    const s = Math.min(cw / 1280, ch / 720);
    const ox = (cw - 1280 * s) / 2, oy = (ch - 720 * s) / 2;
    this.view = { s, ox, oy };
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, cw, ch);
    ctx.setTransform(s, 0, 0, s, ox, oy);
    paintRoom(ctx, st.room, st, ts);
    for (const npc of npcsFor(st.room, st)) {
      const conf = { mabel: { coat: '#6e2434', skin: '#f0cfa8', hat: 'bonnet', dress: true }, tomas: { coat: '#4a3b28', skin: '#dfb28a', hat: 'cap', dress: false } }[npc.who];
      drawFigure(ctx, npc.x, FLOOR, 1.06, { ...conf, facing: this.ada.x < npc.x ? -1 : 1, phase: null, idle: ts / 900 + npc.x });
    }
    drawFigure(ctx, this.ada.x, FLOOR, 1.12, { coat: '#2e3d5c', skin: '#e8c39a', hat: 'fedora', facing: this.ada.facing, phase: this.ada.moving ? this.ada.phase : null, idle: ts / 900, lantern: true, dress: false });
    if (performance.now() < this.highlightUntil) {
      ctx.save();
      ctx.strokeStyle = '#f2cc80'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]);
      ctx.fillStyle = 'rgba(217,164,65,0.10)';
      for (const s of ROOMS[st.room].hotspots) {
        if (!this.spotVisible(s)) continue;
        ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.strokeRect(s.x, s.y, s.w, s.h);
      }
      ctx.restore();
    }
    requestAnimationFrame(t => this.frame(t));
  }
  start() {
    this.refreshChrome();
    this.renderInventory();
    requestAnimationFrame(t => this.frame(t));
  }
}
