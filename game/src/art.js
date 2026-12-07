// art.js — every painted thing in The Stolen Minute.
// Scenes are drawn procedurally on a 1280x720 canvas: layered silhouettes,
// one warm focal glow per room, weather on top. Characters are drawn as
// readable silhouettes (coat, hat, lantern) so they read at a glance.

export const W = 1280, H = 720, FLOOR = 606;

const GOLD = '#d9a441', GOLD2 = '#f2cc80';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color + Math.round(alpha * 255).toString(16).padStart(2, '0'));
  g.addColorStop(1, color + '00');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function skyline(ctx, base, color, seed) {
  ctx.fillStyle = color;
  let x = -10;
  let n = seed;
  while (x < W + 10) {
    n = (n * 1103515245 + 12345) % 2147483648;
    const w = 60 + (n % 110), h = 40 + (n % 130);
    ctx.fillRect(x, base - h, w, h);
    x += w + 6 + (n % 30);
  }
  ctx.fillRect(0, base, W, H - base);
}

// A standing figure drawn by silhouette. opts:
// { coat, skin, hat: 'fedora'|'bonnet'|'cap'|null, dress: bool,
//   facing: 1|-1, phase: 0..1 walk cycle (null = standing), lantern: bool }
export function drawFigure(ctx, x, y, s, o) {
  const bob = o.phase == null ? Math.sin(o.idle || 0) * 1.2 : Math.abs(Math.sin(o.phase * Math.PI * 2)) * -4;
  const yy = y + bob * s;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(x, y + 6 * s, 30 * s, 7 * s, 0, 0, Math.PI * 2); ctx.fill();
  const legSwing = o.phase == null ? 0 : Math.sin(o.phase * Math.PI * 2) * 13 * s;
  ctx.strokeStyle = '#101018';
  ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
  if (!o.dress) {
    ctx.beginPath(); ctx.moveTo(x, yy - 62 * s); ctx.lineTo(x - 9 * s + legSwing, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, yy - 62 * s); ctx.lineTo(x + 9 * s - legSwing, y); ctx.stroke();
  }
  // coat / dress body
  ctx.fillStyle = o.coat;
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, yy - 118 * s);
  ctx.lineTo(x + 11 * s, yy - 118 * s);
  ctx.lineTo(x + (o.dress ? 26 : 17) * s, yy - (o.dress ? 4 : 52) * s);
  ctx.lineTo(x - (o.dress ? 26 : 17) * s, yy - (o.dress ? 4 : 52) * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,204,128,0.5)'; ctx.lineWidth = 1.4 * s;
  ctx.beginPath(); ctx.moveTo(x + 11 * s * o.facing, yy - 118 * s); ctx.lineTo(x + (o.dress ? 26 : 17) * s * o.facing, yy - (o.dress ? 4 : 52) * s); ctx.stroke();
  // head
  ctx.fillStyle = o.skin;
  ctx.beginPath(); ctx.arc(x, yy - 132 * s, 13.5 * s, 0, Math.PI * 2); ctx.fill();
  // hats
  ctx.fillStyle = '#151312';
  if (o.hat === 'fedora') {
    ctx.fillRect(x - 21 * s, yy - 140 * s, 42 * s, 4.6 * s);
    ctx.fillRect(x - 11 * s, yy - 156 * s, 22 * s, 17 * s);
    ctx.fillStyle = GOLD; ctx.fillRect(x - 11 * s, yy - 144 * s, 22 * s, 3 * s);
  } else if (o.hat === 'bonnet') {
    ctx.beginPath(); ctx.arc(x, yy - 136 * s, 15 * s, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - 16 * s, yy - 137 * s, 32 * s, 3.4 * s);
  } else if (o.hat === 'cap') {
    ctx.beginPath(); ctx.arc(x, yy - 138 * s, 13 * s, Math.PI, 0); ctx.fill();
    ctx.fillRect(x + (o.facing > 0 ? 2 : -20) * s, yy - 139 * s, 18 * s, 3.4 * s);
  }
  // lantern in the lead hand
  if (o.lantern) {
    const lx = x + 24 * s * o.facing, ly = yy - 78 * s;
    glow(ctx, lx, ly, 44 * s, '#ffb84d', 0.5);
    ctx.fillStyle = '#0c0c10'; ctx.fillRect(lx - 5 * s, ly - 8 * s, 10 * s, 15 * s);
    ctx.fillStyle = '#ffcf7a'; ctx.fillRect(lx - 3 * s, ly - 5 * s, 6 * s, 9 * s);
  }
}

export function drawPortrait(ctx, who) {
  const S = 104;
  ctx.fillStyle = '#0d1020'; ctx.fillRect(0, 0, S, S);
  glow(ctx, 52, 44, 52, '#d9a441', 0.28);
  const conf = {
    ada:   { coat: '#2e3d5c', skin: '#e8c39a', hat: 'fedora' },
    mabel: { coat: '#6e2434', skin: '#f0cfa8', hat: 'bonnet' },
    tomas: { coat: '#4a3b28', skin: '#dfb28a', hat: 'cap' },
    thorn: { coat: '#3c2a4d', skin: '#e8c39a', hat: null },
    none:  { coat: '#23283f', skin: '#9aa3bd', hat: null }
  }[who] || { coat: '#23283f', skin: '#9aa3bd', hat: null };
  ctx.save();
  drawFigure(ctx, 52, 232, 1.38, { ...conf, facing: 1, phase: null, idle: 1, dress: who === 'mabel' });
  ctx.restore();
  if (who === 'none') {
    ctx.fillStyle = '#8b93ad'; ctx.font = 'italic 30px Georgia'; ctx.textAlign = 'center';
    ctx.fillText('?', 52, 62);
  }
}

// ------------------------------------------------------------- rooms
function paintGate(ctx, st, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0a1122'); g.addColorStop(0.7, '#0d1526'); g.addColorStop(1, '#070a12');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#cfd8ee'; ctx.beginPath(); ctx.arc(1095, 105, 42, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 1095, 105, 130, '#b9c8ee', 0.20);
  skyline(ctx, 470, '#0a0e1a', 7);
  skyline(ctx, 520, '#06080f', 23);
  ctx.fillStyle = '#0a0d16'; ctx.fillRect(0, FLOOR - 26, W, H - FLOOR + 26);
  // the great round gate — the room's focal point
  glow(ctx, 640, 330, 300, '#d9a441', 0.13);
  ctx.strokeStyle = '#5b6a86'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(640, 330, 188, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 9;
  for (const dx of [-95, 0, 95]) { ctx.beginPath(); ctx.moveTo(640 + dx, 155); ctx.lineTo(640 + dx, 505); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(452, 330); ctx.lineTo(828, 330); ctx.stroke();
  ctx.fillStyle = '#131a2c'; ctx.beginPath(); ctx.arc(640, 330, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(640, 330, 44, 0, Math.PI * 2); ctx.stroke();
  if (st.flags.gateOpen) { ctx.fillStyle = '#0a0d16'; ctx.fillRect(452, 150, 376, 366); glow(ctx, 640, 330, 200, '#f2cc80', 0.10); }
  // lamp post
  ctx.fillStyle = '#11141f'; ctx.fillRect(1072, 300, 9, 306);
  glow(ctx, 1077, 288, 90, '#ffb84d', 0.5);
  ctx.fillStyle = '#ffcf7a'; ctx.fillRect(1066, 274, 22, 26);
  ctx.strokeStyle = '#0c0c10'; ctx.strokeRect(1066, 274, 22, 26);
  // pump
  ctx.fillStyle = '#1d2739'; rr(ctx, 150, 470, 66, 90, 6); ctx.fill();
  ctx.strokeStyle = '#5b6a86'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(183, 470); ctx.lineTo(183, 428); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(183, 436); ctx.quadraticCurveTo(232, 430, 228, 462); ctx.stroke();
  // footprints + dropped glove
  ctx.fillStyle = 'rgba(160,180,220,0.20)';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(408 + i * 22, 578 + (i % 2) * 9, 9, 4.4, 0.4, 0, Math.PI * 2); ctx.fill(); }
  if (!st.has('glove')) {
    ctx.fillStyle = '#3d4d33';
    ctx.beginPath(); ctx.ellipse(524, 596, 17, 8, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(512, 580, 7, 14); ctx.fillRect(522, 578, 7, 15); ctx.fillRect(532, 580, 7, 13);
  }
  rain(ctx, t);
}

function paintLodge(ctx, st, t) {
  ctx.fillStyle = '#141021'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0d0a16'; ctx.fillRect(0, FLOOR - 10, W, H);
  // window with frozen moon
  ctx.fillStyle = '#1b2742'; rr(ctx, 990, 70, 150, 180, 8); ctx.fill();
  ctx.strokeStyle = '#4a3b28'; ctx.lineWidth = 7; rr(ctx, 990, 70, 150, 180, 8); ctx.stroke();
  ctx.fillStyle = '#cfd8ee'; ctx.beginPath(); ctx.arc(1065, 130, 27, 0, Math.PI * 2); ctx.fill();
  // fireplace — focal glow
  ctx.fillStyle = '#241a12'; rr(ctx, 55, 225, 215, 300, 10); ctx.fill();
  ctx.fillStyle = '#120c07'; rr(ctx, 85, 285, 155, 240, 8); ctx.fill();
  const fl = st.flags.fireOut ? 0.12 : 0.55 + Math.sin(t / 130) * 0.1;
  glow(ctx, 162, 460, 170, '#ff8c3a', fl);
  ctx.fillStyle = st.flags.fireOut ? '#33261c' : '#ff9a44';
  ctx.beginPath(); ctx.ellipse(162, 492, 52, 17, 0, 0, Math.PI * 2); ctx.fill();
  if (!st.flags.fireOut) {
    ctx.fillStyle = '#ffc46b';
    ctx.beginPath(); ctx.moveTo(140, 492); ctx.quadraticCurveTo(162, 420 + Math.sin(t / 170) * 7, 186, 492); ctx.fill();
  }
  ctx.fillStyle = '#0c0906'; ctx.fillRect(70, 208, 185, 20);
  // table + logbook
  ctx.fillStyle = '#2c2013'; rr(ctx, 520, 470, 260, 26, 5); ctx.fill();
  ctx.fillRect(545, 496, 16, 80); ctx.fillRect(739, 496, 16, 80);
  if (!st.flags.logbookRead || true) {
    ctx.fillStyle = '#5c1f24'; rr(ctx, 596, 442, 92, 30, 3); ctx.fill();
    ctx.fillStyle = '#e8ddc3'; rr(ctx, 602, 446, 80, 21, 2); ctx.fill();
  }
  // cabinet with drawer
  ctx.fillStyle = '#33261a'; rr(ctx, 950, 350, 150, 190, 6); ctx.fill();
  ctx.strokeStyle = '#17100a'; ctx.lineWidth = 3; rr(ctx, 968, 372, 114, 56, 4); ctx.stroke(); rr(ctx, 968, 446, 114, 56, 4); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(1025, 400, 5, 0, Math.PI * 2); ctx.arc(1025, 474, 5, 0, Math.PI * 2); ctx.fill();
  // water barrel
  ctx.fillStyle = '#3a2c1c'; rr(ctx, 826, 452, 104, 108, 10); ctx.fill();
  ctx.strokeStyle = '#17100a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(826, 486); ctx.lineTo(930, 486); ctx.moveTo(826, 528); ctx.lineTo(930, 528); ctx.stroke();
  ctx.fillStyle = '#274b63'; ctx.beginPath(); ctx.ellipse(878, 456, 48, 9, 0, 0, Math.PI * 2); ctx.fill();
  if (!st.has('bucket')) {
    ctx.fillStyle = '#5b6a86'; ctx.beginPath(); ctx.moveTo(782, 516); ctx.lineTo(818, 516); ctx.lineTo(813, 552); ctx.lineTo(787, 552); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(800, 514, 13, Math.PI, 0); ctx.stroke();
  }
  // cot
  ctx.fillStyle = '#26304a'; rr(ctx, 300, 500, 170, 34, 8); ctx.fill();
  ctx.fillStyle = '#39466a'; rr(ctx, 306, 478, 52, 26, 7); ctx.fill();
  motes(ctx, t, '#ffca7a');
}

function paintStudy(ctx, st, t) {
  ctx.fillStyle = '#101623'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0a0d16'; ctx.fillRect(0, FLOOR - 10, W, H);
  // shelves left
  ctx.fillStyle = '#1a140d'; ctx.fillRect(30, 150, 130, 380);
  for (let rI = 0; rI < 4; rI++) for (let b = 0; b < 6; b++) {
    ctx.fillStyle = ['#5c1f24', '#24425c', '#6b5322', '#2c4a34', '#46355e'][(rI * 6 + b) % 5];
    ctx.fillRect(42 + b * 19, 168 + rI * 92, 14, 62);
  }
  ctx.fillStyle = '#0d0a06'; for (let rI = 0; rI < 4; rI++) ctx.fillRect(30, 236 + rI * 92, 130, 8);
  // painting of the tower
  ctx.fillStyle = '#0e1626'; rr(ctx, 232, 104, 158, 168, 4); ctx.fill();
  ctx.strokeStyle = '#8c6629'; ctx.lineWidth = 8; rr(ctx, 232, 104, 158, 168, 4); ctx.stroke();
  ctx.fillStyle = '#1d2a44'; ctx.fillRect(292, 138, 38, 118);
  ctx.strokeStyle = GOLD2; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(311, 172, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(311, 172); ctx.lineTo(311, 160); ctx.moveTo(311, 172); ctx.lineTo(302, 172); ctx.stroke();
  // stopped wall clock
  ctx.fillStyle = '#171021'; ctx.beginPath(); ctx.arc(886, 152, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(886, 152, 58, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#e8ddc3'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(886, 152); ctx.lineTo(886, 112); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(886, 152); ctx.lineTo(852, 152); ctx.stroke();
  // desk — focal lamp glow
  glow(ctx, 700, 420, 210, '#ffb84d', 0.30);
  ctx.fillStyle = '#2c2013'; rr(ctx, 470, 472, 330, 30, 6); ctx.fill();
  ctx.fillRect(492, 502, 18, 84); ctx.fillRect(760, 502, 18, 84);
  ctx.fillStyle = '#cbbd93'; rr(ctx, 588, 436, 118, 40, 3); ctx.fill();
  ctx.strokeStyle = '#5b6a86'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(600, 448); ctx.lineTo(694, 448); ctx.moveTo(600, 458); ctx.lineTo(680, 458); ctx.stroke();
  ctx.fillStyle = '#0c0c10'; ctx.fillRect(726, 402, 8, 36);
  glow(ctx, 730, 396, 54, '#ffcf7a', 0.65); ctx.fillStyle = '#ffcf7a'; ctx.fillRect(719, 386, 22, 18);
  // safe
  ctx.fillStyle = '#1b2130'; rr(ctx, 992, 330, 152, 180, 10); ctx.fill();
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 4; rr(ctx, 1008, 348, 120, 144, 8); ctx.stroke();
  ctx.fillStyle = '#0e1220'; ctx.beginPath(); ctx.arc(1068, 420, 30, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(1068, 420, 30, 0, Math.PI * 2); ctx.stroke();
  if (st.flags.safeOpen) { ctx.fillStyle = '#05070c'; rr(ctx, 1008, 348, 120, 144, 8); ctx.fill(); glow(ctx, 1068, 420, 60, '#d9a441', 0.3); }
  motes(ctx, t, '#9fb4dd');
}

function paintLibrary(ctx, st, t) {
  ctx.fillStyle = '#0e1420'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#090b13'; ctx.fillRect(0, FLOOR - 10, W, H);
  // towering shelves
  for (const sx of [36, 330, 880, 1090]) {
    ctx.fillStyle = '#171008'; ctx.fillRect(sx, 90, 168, 430);
    for (let rI = 0; rI < 5; rI++) for (let b = 0; b < 7; b++) {
      ctx.fillStyle = ['#5c1f24', '#24425c', '#6b5322', '#2c4a34', '#46355e', '#71463a'][(rI * 7 + b + sx) % 6];
      ctx.fillRect(sx + 10 + b * 22, 104 + rI * 84, 16, 58);
    }
    ctx.fillStyle = '#0c0805'; for (let rI = 0; rI < 5; rI++) ctx.fillRect(sx, 168 + rI * 84, 168, 7);
  }
  // the lectern of hours — focal
  glow(ctx, 640, 330, 240, '#d9a441', st.flags.shelfSolved ? 0.30 : 0.16);
  ctx.fillStyle = '#241a10'; rr(ctx, 516, 268, 248, 190, 8); ctx.fill();
  ctx.strokeStyle = '#8c6629'; ctx.lineWidth = 3; rr(ctx, 528, 280, 224, 120, 6); ctx.stroke();
  const books = [['dusk', '#8f242c'], ['midnight', '#24425c'], ['dawn', '#b45309'], ['noon', '#ca8a04']];
  books.forEach(([id, col], i) => {
    const bx = 548 + i * 54, done = (st.shelfDone || []).includes(id);
    ctx.fillStyle = col; rr(ctx, bx, 306, 42, 82, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,233,176,0.85)'; ctx.fillRect(bx + 5, 316, 32, 5);
    if (done) { ctx.strokeStyle = GOLD2; ctx.lineWidth = 2.4; rr(ctx, bx - 3, 303, 48, 88, 4); ctx.stroke(); }
  });
  ctx.fillStyle = '#1c1410'; rr(ctx, 596, 458, 88, 66, 5); ctx.fill();
  if (st.flags.shelfSolved) {
    ctx.fillStyle = '#05070c'; rr(ctx, 592, 286, 96, 108, 5); ctx.fill();
    glow(ctx, 640, 340, 70, '#d9a441', 0.4);
    if (!st.has('rusted_gear') && !st.flags.gearTaken) { ctx.fillStyle = '#7a4b3a'; ctx.beginPath(); ctx.arc(640, 340, 17, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(640, 340, 6, 0, Math.PI * 2); ctx.fill(); }
  }
  // reading chair + candle on its own stand
  ctx.fillStyle = '#3d1f26'; rr(ctx, 200, 398, 100, 66, 12); ctx.fill();
  ctx.fillStyle = '#54262f'; rr(ctx, 200, 458, 100, 52, 10); ctx.fill();
  ctx.fillStyle = '#2c161c'; rr(ctx, 192, 448, 14, 66, 6); ctx.fill(); rr(ctx, 294, 448, 14, 66, 6); ctx.fill();
  ctx.fillStyle = '#1c1410'; rr(ctx, 838, 486, 34, 60, 4); ctx.fill();
  glow(ctx, 855, 452, 55, '#ffcf7a', 0.5); ctx.fillStyle = '#e8ddc3'; ctx.fillRect(851, 452, 7, 22);
  ctx.fillStyle = '#ffb84d'; ctx.beginPath(); ctx.ellipse(854, 447, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
  // atlas globe
  ctx.fillStyle = '#24425c'; ctx.beginPath(); ctx.arc(988, 500, 42, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8c6629'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(988, 500, 42, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(988, 500, 18, 42, 0.4, 0, Math.PI * 2); ctx.stroke();
  motes(ctx, t, '#c9d2ea');
}

function paintWorkshop(ctx, st, t) {
  ctx.fillStyle = '#120f14'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0a0908'; ctx.fillRect(0, FLOOR - 10, W, H);
  // boiler — focal
  const hot = st.flags.powerOn;
  glow(ctx, 1010, 330, 250, hot ? '#ff8c3a' : '#d9a441', hot ? 0.30 : 0.10);
  ctx.fillStyle = '#26202a'; rr(ctx, 905, 165, 215, 330, 26); ctx.fill();
  ctx.strokeStyle = '#17131c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(905, 250); ctx.lineTo(1120, 250); ctx.moveTo(905, 410); ctx.lineTo(1120, 410); ctx.stroke();
  ctx.fillStyle = '#0e0c10'; rr(ctx, 972, 380, 82, 92, 8); ctx.fill();
  if (hot) { glow(ctx, 1013, 426, 60, '#ff8c3a', 0.7); ctx.fillStyle = '#ff9a44'; ctx.beginPath(); ctx.ellipse(1013, 448, 22, 12, 0, 0, Math.PI * 2); ctx.fill(); }
  // pressure gauge
  ctx.fillStyle = '#e8ddc3'; ctx.beginPath(); ctx.arc(1012, 205, 30, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0c0c10'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1012, 205); ctx.lineTo(1012 + Math.cos(-2.2 + (st.valveSum || 0) * 0.55) * 21, 205 + Math.sin(-2.2 + (st.valveSum || 0) * 0.55) * 21); ctx.stroke();
  // pipes + three valve wheels
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(905, 300); ctx.lineTo(700, 300); ctx.lineTo(700, 420); ctx.stroke();
  [905, 1012, 1119].forEach((vx, i) => {
    const turns = (st.valves || [0, 0, 0])[i];
    ctx.strokeStyle = turns > 0 ? GOLD : '#5b6a86'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(vx, 452, 21, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 3; k++) { const a = turns * 1.1 + k * 2.09; ctx.beginPath(); ctx.moveTo(vx, 452); ctx.lineTo(vx + Math.cos(a) * 19, 452 + Math.sin(a) * 19); ctx.stroke(); }
  });
  // lever
  ctx.fillStyle = '#17131c'; rr(ctx, 838, 500, 26, 62, 5); ctx.fill();
  ctx.strokeStyle = '#8b93ad'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(851, 505); ctx.lineTo(st.flags.powerOn ? 880 : 828, 452); ctx.stroke();
  ctx.fillStyle = '#8f242c'; ctx.beginPath(); ctx.arc(st.flags.powerOn ? 880 : 828, 452, 9, 0, Math.PI * 2); ctx.fill();
  // fuse box
  ctx.fillStyle = '#1b2130'; rr(ctx, 96, 148, 116, 118, 7); ctx.fill();
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 3; rr(ctx, 108, 160, 92, 94, 5); ctx.stroke();
  ctx.fillStyle = st.flags.fuseIn ? '#7dd87d' : '#3a3f5c';
  ctx.beginPath(); ctx.arc(154, 186, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0e1220'; rr(ctx, 128, 208, 52, 30, 3); ctx.fill();
  if (st.flags.fuseIn) { ctx.fillStyle = '#cd7f32'; rr(ctx, 134, 214, 40, 18, 2); ctx.fill(); }
  // workbench with oil can and fuse
  ctx.fillStyle = '#2c2013'; rr(ctx, 238, 468, 300, 26, 5); ctx.fill();
  ctx.fillRect(258, 494, 16, 76); ctx.fillRect(504, 494, 16, 76);
  if (!st.flags.benchSearched) {
    ctx.fillStyle = '#c89d54'; ctx.beginPath(); ctx.moveTo(320, 468); ctx.lineTo(352, 468); ctx.lineTo(346, 440); ctx.lineTo(326, 440); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cd7f32'; rr(ctx, 428, 442, 34, 26, 3); ctx.fill();
  }
  if (hot) steam(ctx, t);
  motes(ctx, t, '#ffb37a');
}

function paintBelfry(ctx, st, t) {
  ctx.fillStyle = '#0c101d'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#080a11'; ctx.fillRect(0, FLOOR - 10, W, H);
  // arched window behind the great clock
  ctx.fillStyle = '#131e33'; rr(ctx, 452, 40, 376, 470, 180); ctx.fill();
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 6; rr(ctx, 452, 40, 376, 470, 180); ctx.stroke();
  // the great clock — the game's focal image
  glow(ctx, 640, 262, 300, '#d9a441', 0.20);
  ctx.fillStyle = '#101623'; ctx.beginPath(); ctx.arc(640, 262, 172, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(640, 262, 172, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#3a3f5c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(640, 262, 148, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#e8ddc3';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillRect(640 + Math.cos(a) * 132 - 2, 262 + Math.sin(a) * 132 - 7, 4, 14); }
  const mins = st.flags.clockSet ? 0 : 45, hrs = st.flags.clockSet ? 12 : 11;
  const ma = (mins / 60) * Math.PI * 2 - Math.PI / 2, ha = ((hrs % 12) / 12) * Math.PI * 2 - Math.PI / 2 + (mins / 60) * 0.5;
  ctx.strokeStyle = '#f2cc80'; ctx.lineCap = 'round';
  ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(640, 262); ctx.lineTo(640 + Math.cos(ma) * 118, 262 + Math.sin(ma) * 118); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(640, 262); ctx.lineTo(640 + Math.cos(ha) * 78, 262 + Math.sin(ha) * 78); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(640, 262, 10, 0, Math.PI * 2); ctx.fill();
  // gear housing
  ctx.fillStyle = '#1b2130'; rr(ctx, 552, 428, 176, 108, 9); ctx.fill();
  ctx.strokeStyle = '#39445c'; ctx.lineWidth = 3; rr(ctx, 566, 442, 148, 80, 6); ctx.stroke();
  if (st.flags.gearIn) {
    ctx.fillStyle = '#c89d54'; ctx.beginPath(); ctx.arc(640, 482, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#101623'; ctx.beginPath(); ctx.arc(640, 482, 11, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + (st.flags.powerOn ? t / 300 : 0); ctx.fillStyle = '#c89d54'; ctx.fillRect(640 + Math.cos(a) * 30 - 5, 482 + Math.sin(a) * 30 - 5, 10, 10); }
  }
  // aether pedestal
  ctx.fillStyle = '#232a3f'; rr(ctx, 252, 452, 104, 84, 7); ctx.fill();
  if (st.flags.coreIn) { glow(ctx, 304, 428, 66, '#7dd8f0', 0.65); ctx.fillStyle = '#aee9fa'; ctx.beginPath(); ctx.arc(304, 428, 15, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.fillStyle = '#12172a'; ctx.beginPath(); ctx.arc(304, 436, 15, 0, Math.PI * 2); ctx.fill(); }
  // the century bell + rope
  ctx.fillStyle = '#8c6629';
  ctx.beginPath();
  ctx.moveTo(1050, 92);
  ctx.bezierCurveTo(1012, 92, 1002, 140, 998, 178);
  ctx.bezierCurveTo(996, 202, 988, 214, 980, 224);
  ctx.lineTo(1120, 224);
  ctx.bezierCurveTo(1112, 214, 1104, 202, 1102, 178);
  ctx.bezierCurveTo(1098, 140, 1088, 92, 1050, 92);
  ctx.fill();
  ctx.fillStyle = '#a87f35'; ctx.beginPath(); ctx.ellipse(1050, 226, 70, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5e4718'; ctx.beginPath(); ctx.arc(1050, 234, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6e5320'; ctx.fillRect(1042, 74, 16, 20);
  ctx.strokeStyle = '#c9b083'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1050, 238); ctx.lineTo(1050, 452); ctx.stroke();
  motes(ctx, t, '#9fb4dd');
}

function rain(ctx, t) {
  ctx.strokeStyle = 'rgba(160,180,220,0.28)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 70; i++) {
    const x = (i * 173 + ((t / 9) * (1 + (i % 3) * 0.4))) % (W + 60) - 30;
    const y = (i * 271 + t / 3.2) % (H + 40) - 20;
    ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 15);
  }
  ctx.stroke();
}
function motes(ctx, t, color) {
  ctx.fillStyle = color + '55';
  for (let i = 0; i < 22; i++) {
    const x = (i * 197 + Math.sin(t / 1900 + i) * 22 + W) % W;
    const y = (i * 149 + Math.cos(t / 2400 + i * 2) * 16 + H) % H;
    ctx.fillRect(x, y, 2.2, 2.2);
  }
}
function steam(ctx, t) {
  ctx.fillStyle = 'rgba(220,228,245,0.10)';
  for (let i = 0; i < 8; i++) {
    const y = 380 - ((t / 14 + i * 46) % 300);
    ctx.beginPath(); ctx.ellipse(760 + Math.sin(t / 700 + i) * 26, y, 20 + (380 - y) / 9, 12 + (380 - y) / 14, 0, 0, Math.PI * 2); ctx.fill();
  }
}

const PAINTERS = { gate: paintGate, lodge: paintLodge, study: paintStudy, library: paintLibrary, workshop: paintWorkshop, belfry: paintBelfry };
export function paintRoom(ctx, roomId, st, t) { PAINTERS[roomId](ctx, st, t); }
