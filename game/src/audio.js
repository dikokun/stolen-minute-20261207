// audio.js — all sound in The Stolen Minute is synthesized WebAudio:
// short shaped tones for actions, filtered noise for rain, and a low
// two-note drone under the tower rooms. No audio files are loaded.

let ac = null, master = null, rainGain = null, muted = false, musicNodes = [];

function ensure() {
  if (ac) return true;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = muted ? 0 : 0.9;
    master.connect(ac.destination);
    return true;
  } catch (e) { return false; }
}

function tone(freq, dur, type, vol, slideTo, delay) {
  if (!ensure() || muted) return;
  const t0 = ac.currentTime + (delay || 0);
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  click()  { tone(330, 0.06, 'triangle', 0.10, 190); },
  step()   { tone(90 + Math.random() * 30, 0.05, 'sine', 0.05, 60); },
  paper()  { tone(540, 0.09, 'sawtooth', 0.035, 260); },
  pickup() { tone(520, 0.1, 'triangle', 0.1); tone(780, 0.16, 'triangle', 0.1, null, 0.07); },
  lock()   { tone(230, 0.08, 'square', 0.08); tone(470, 0.15, 'triangle', 0.1, null, 0.09); },
  unlock() { tone(300, 0.07, 'square', 0.07); tone(420, 0.07, 'square', 0.07, null, 0.08); tone(640, 0.2, 'triangle', 0.11, null, 0.16); },
  error()  { tone(160, 0.16, 'sawtooth', 0.08, 110); },
  chime()  { tone(523.25, 0.3, 'sine', 0.1); tone(659.25, 0.3, 'sine', 0.1, null, 0.1); tone(783.99, 0.5, 'sine', 0.11, null, 0.2); },
  gear()   { tone(140, 0.12, 'square', 0.07, 90); tone(180, 0.12, 'square', 0.07, 120, 0.13); tone(240, 0.2, 'triangle', 0.09, null, 0.26); },
  steam()  { if (!ensure() || muted) return; noiseBurst(0.5, 900, 0.05); },
  bell()   { tone(392, 2.4, 'sine', 0.16); tone(587, 2.0, 'sine', 0.07, null, 0.02); tone(784, 1.5, 'sine', 0.05, null, 0.03); },
  victory() { [261.63, 329.63, 392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.9, 'triangle', 0.11, null, i * 0.16)); }
};

function noiseBurst(dur, freq, vol) {
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource(); src.buffer = buf;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
  const g = ac.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(master); src.start();
}

export function startRain() {
  if (!ensure() || rainGain) return;
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 480;
  rainGain = ac.createGain(); rainGain.gain.value = muted ? 0 : 0.045;
  src.connect(f); f.connect(rainGain); rainGain.connect(master); src.start();
}

export function startMusic() {
  if (!ensure() || musicNodes.length) return;
  // a slow D-minor drone: root + fifth, breathing against each other
  [[73.42, 0.05], [110, 0.032], [146.83, 0.02]].forEach(([fr, vol]) => {
    const osc = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
    osc.type = 'triangle'; osc.frequency.value = fr;
    g.gain.value = vol;
    lfo.frequency.value = 0.07 + Math.random() * 0.05; lg.gain.value = vol * 0.5;
    lfo.connect(lg); lg.connect(g.gain);
    osc.connect(g); g.connect(master);
    osc.start(); lfo.start();
    musicNodes.push(osc, lfo);
  });
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.9;
  if (rainGain) rainGain.gain.value = muted ? 0 : 0.045;
  return muted;
}
export function isMuted() { return muted; }
export function unlockAudio() { ensure(); if (ac && ac.state === 'suspended') ac.resume(); }
