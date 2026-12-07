// main.js — boots The Stolen Minute: title screen, new game and
// continue wiring, music, and the staged scenes the maker uses to take
// the entry's screenshots (?shot=cover|library|belfry).

import { Engine, makeState } from './engine.js';
import { sfx, startRain, startMusic, unlockAudio } from './audio.js';
import { drawPortrait } from './art.js';

const $ = id => document.getElementById(id);
const eng = new Engine();
window.__engine = eng;

function stageDialogue(key, idx) {
  eng.say(key);
  const d = eng.dlg;
  d.idx = idx || 0;
  eng.showLine();
  clearInterval(d.typing);
  d.shown = d.full.length;
  $('dlgText').textContent = d.full;
}

function applyStaging(shot) {
  $('titleOverlay').classList.remove('open');
  if (shot === 'cover') {
    eng.st = makeState({ room: 'gate', inventory: ['glove', 'iron_key'], clues: ['prints', 'glove'], flags: { sawPrints: true }, chapterShown: 1 });
    eng.ada.x = 545;
    eng.refreshChrome(); eng.renderInventory();
    stageDialogue('mabelTrust', 1);
  } else if (shot === 'library') {
    eng.st = makeState({ room: 'library', inventory: ['glove', 'iron_key', 'study_key'], clues: ['prints', 'logbook', 'blueprint'], flags: { sawPrints: true, gateOpen: true, logbookRead: true, blueprintRead: true, safeOpen: true, studyOpen: true }, shelfDone: ['midnight', 'dusk'], chapterShown: 2 });
    eng.ada.x = 470;
    eng.refreshChrome(); eng.renderInventory();
    stageDialogue('bookRight', 0);
  } else if (shot === 'belfry') {
    eng.st = makeState({ room: 'belfry', inventory: ['glove', 'iron_key', 'study_key', 'workshop_key', 'bucket', 'crest', 'oil_can'], clues: ['prints', 'logbook', 'blueprint', 'confession'], flags: { sawPrints: true, gateOpen: true, logbookRead: true, blueprintRead: true, safeOpen: true, studyOpen: true, shelfSolved: true, gearTaken: true, benchSearched: true, fuseIn: true, steamReady: true, powerOn: true, gearIn: true, coreIn: true, crestMade: true }, chapterShown: 3 });
    eng.ada.x = 690;
    eng.refreshChrome(); eng.renderInventory();
    stageDialogue('confession', 1);
  }
}

function newGame() {
  unlockAudio();
  eng.clearSave();
  eng.st = makeState();
  eng.ada.x = 480;
  $('titleOverlay').classList.remove('open');
  startRain(); startMusic();
  eng.refreshChrome(); eng.renderInventory();
  eng.showChapterCard(1, () => eng.say('intro'));
  eng.st.chapterShown = 1;
  eng.save();
  sfx.click();
}

function continueGame() {
  unlockAudio();
  if (eng.load()) {
    $('titleOverlay').classList.remove('open');
    eng.ada.x = 480;
    startRain(); startMusic();
    eng.refreshChrome(); eng.renderInventory();
    sfx.click();
  }
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  applyStaging(shot);
} else {
  $('titleOverlay').classList.add('open');
  if (eng.hasSave()) $('btnContinue').style.display = '';
}
$('btnNew').addEventListener('click', newGame);
$('btnContinue').addEventListener('click', continueGame);
drawPortrait($('portraitCanvas').getContext('2d'), 'ada');
eng.start();
