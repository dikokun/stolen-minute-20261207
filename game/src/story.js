// story.js — the case itself: rooms, people, items, puzzles and every
// line of dialogue in The Stolen Minute. Pure data plus one action table;
// the engine walks, renders and plays back whatever is written here.
//
// The chain, for the reader: wet footprints earn Mabel's trust and her
// iron key. The lodge logbook points under the cot for the study key.
// The study blueprint names the safe's year and the boiler's valve
// order. The library's four books of hours open the gear niche. The
// workshop oils the gear and wakes the steam. Two halves of the
// Keeper's crest, joined, open the belfry — and Tomas, who has been
// lying since the gate, only confesses when he sees that crest whole.

export const VALVE_TARGET = [3, 1, 2];
export const BOOK_ORDER = ['midnight', 'dusk', 'noon', 'dawn'];

export const ITEMS = {
  glove:      { en: 'A Dropped Glove', id: 'Sarung Tangan yang Jatuh',
    svg: '<svg viewBox="0 0 64 64"><path d="M22 30V14a5 5 0 0110 0V12a5 5 0 0110 0v16c6 2 8 6 8 12 0 10-8 16-16 16S18 50 18 40c0-5 1-8 4-10z" fill="#3d4d33" stroke="#232d1e" stroke-width="2.4"/></svg>' },
  iron_key:   { en: 'Iron Gate Key', id: 'Kunci Besi Gerbang',
    svg: '<svg viewBox="0 0 64 64"><circle cx="20" cy="32" r="10" fill="none" stroke="#94a3b8" stroke-width="4.5"/><line x1="30" y1="32" x2="54" y2="32" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round"/><line x1="44" y1="32" x2="44" y2="41" stroke="#94a3b8" stroke-width="4"/><line x1="51" y1="32" x2="51" y2="39" stroke="#94a3b8" stroke-width="4"/></svg>' },
  bucket:     { en: 'Bucket', id: 'Ember',
    svg: '<svg viewBox="0 0 64 64"><path d="M14 22h36l-4 30H18z" fill="#5b6a86" stroke="#39445c" stroke-width="2.4"/><path d="M18 22c2-9 26-9 28 0" fill="none" stroke="#94a3b8" stroke-width="3"/><path d="M17 32h30" stroke="#274b63" stroke-width="5"/></svg>' },
  crest_half: { en: 'Half a Brass Crest', id: 'Separuh Lambang Kuningan',
    svg: '<svg viewBox="0 0 64 64"><path d="M32 8a24 24 0 010 48z" fill="#c89d54" stroke="#8c6629" stroke-width="2.4"/><circle cx="32" cy="32" r="7" fill="#101623"/><path d="M32 14v10M32 40v10" stroke="#8c6629" stroke-width="3"/></svg>' },
  study_key:  { en: 'Study Key', id: 'Kunci Ruang Kerja',
    svg: '<svg viewBox="0 0 64 64"><circle cx="20" cy="32" r="10" fill="none" stroke="#f2cc80" stroke-width="4"/><line x1="30" y1="32" x2="54" y2="32" stroke="#f2cc80" stroke-width="4" stroke-linecap="round"/><line x1="43" y1="32" x2="43" y2="42" stroke="#f2cc80" stroke-width="4"/><line x1="51" y1="32" x2="51" y2="39" stroke="#f2cc80" stroke-width="4"/></svg>' },
  crest_half2:{ en: 'The Other Half of the Crest', id: 'Separuh Lambang Lainnya',
    svg: '<svg viewBox="0 0 64 64"><path d="M32 8a24 24 0 000 48z" fill="#c89d54" stroke="#8c6629" stroke-width="2.4"/><circle cx="32" cy="32" r="7" fill="#101623"/><path d="M32 14v10M32 40v10" stroke="#8c6629" stroke-width="3"/></svg>' },
  crest:      { en: "The Keeper's Crest, Whole", id: 'Lambang Penjaga, Utuh',
    svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#c89d54" stroke="#8c6629" stroke-width="2.4"/><circle cx="32" cy="32" r="7" fill="#101623"/><path d="M32 12v13M32 39v13M12 32h13M39 32h13" stroke="#8c6629" stroke-width="3"/></svg>' },
  aether:     { en: 'Vial of Aether', id: 'Botol Aether',
    svg: '<svg viewBox="0 0 64 64"><path d="M26 8h12v10l8 12v22a4 4 0 01-4 4H22a4 4 0 01-4-4V30l8-12z" fill="#274b63" stroke="#7dd8f0" stroke-width="2.2"/><path d="M20 40h24v10a2 2 0 01-2 2H22a2 2 0 01-2-2z" fill="#7dd8f0" opacity="0.75"/><circle cx="32" cy="33" r="3" fill="#aee9fa"/></svg>' },
  rusted_gear:{ en: 'Rusted Gear', id: 'Gir Berkarat',
    svg: '<svg viewBox="0 0 64 64"><g fill="#7a4b3a" stroke="#42241a" stroke-width="2"><circle cx="32" cy="32" r="16"/><rect x="28" y="8" width="8" height="48" rx="2"/><rect x="8" y="28" width="48" height="8" rx="2"/><rect x="28" y="8" width="8" height="48" rx="2" transform="rotate(45 32 32)"/><rect x="28" y="8" width="8" height="48" rx="2" transform="rotate(-45 32 32)"/></g><circle cx="32" cy="32" r="7" fill="#111520"/></svg>' },
  oiled_gear: { en: 'Oiled Gear', id: 'Gir Berminyak',
    svg: '<svg viewBox="0 0 64 64"><g fill="#f2cc80" stroke="#8c6629" stroke-width="2"><circle cx="32" cy="32" r="16"/><rect x="28" y="8" width="8" height="48" rx="2"/><rect x="8" y="28" width="48" height="8" rx="2"/><rect x="28" y="8" width="8" height="48" rx="2" transform="rotate(45 32 32)"/><rect x="28" y="8" width="8" height="48" rx="2" transform="rotate(-45 32 32)"/></g><circle cx="32" cy="32" r="7" fill="#111520" stroke="#fff" stroke-width="1.6"/></svg>' },
  oil_can:    { en: 'Oil Can', id: 'Kaleng Oli',
    svg: '<svg viewBox="0 0 64 64"><path d="M18 32h22l4 18H14z" fill="#c89d54" stroke="#f2cc80" stroke-width="2"/><path d="M29 32L48 14" stroke="#f2cc80" stroke-width="4" stroke-linecap="round"/><circle cx="51" cy="18" r="3" fill="#38bdf8"/><path d="M18 38c-6 0-6 10 0 10" fill="none" stroke="#f2cc80" stroke-width="3"/></svg>' },
  fuse:       { en: 'Copper Fuse', id: 'Sekring Tembaga',
    svg: '<svg viewBox="0 0 64 64"><rect x="22" y="12" width="20" height="40" rx="4" fill="rgba(148,163,184,0.35)" stroke="#cbd5e1" stroke-width="2"/><rect x="20" y="12" width="24" height="9" fill="#cd7f32"/><rect x="20" y="43" width="24" height="9" fill="#cd7f32"/><path d="M32 21l-4 7 8 6-4 9" fill="none" stroke="#facc15" stroke-width="2.5"/></svg>' },
  workshop_key:{ en: 'Workshop Key', id: 'Kunci Bengkel',
    svg: '<svg viewBox="0 0 64 64"><rect x="14" y="22" width="20" height="20" rx="4" fill="none" stroke="#cd7f32" stroke-width="4.2"/><line x1="34" y1="32" x2="54" y2="32" stroke="#cd7f32" stroke-width="4.2" stroke-linecap="round"/><line x1="47" y1="32" x2="47" y2="41" stroke="#cd7f32" stroke-width="3.6"/></svg>' }
};

export const ROOMS = {
  gate: { chapter: 1, adaStart: 480, name: { en: 'Tower Gate Yard', id: 'Halaman Gerbang Menara' },
    npcs: [{ who: 'mabel', x: 330 }],
    hotspots: [
      { id: 'mabel', x: 282, y: 372, w: 100, h: 234, cursor: 'talk', stand: 420, label: { en: 'Mabel Crane', id: 'Mabel Crane' } },
      { id: 'footprints', x: 386, y: 556, w: 140, h: 44, cursor: 'look', stand: 470, label: { en: 'Wet Footprints', id: 'Jejak Kaki Basah' } },
      { id: 'glove', x: 492, y: 574, w: 66, h: 34, cursor: 'hand', stand: 524, label: { en: 'A Dropped Glove', id: 'Sarung Tangan yang Jatuh' } },
      { id: 'pump', x: 138, y: 416, w: 100, h: 140, cursor: 'hand', stand: 268, label: { en: 'Yard Pump', id: 'Pompa Halaman' } },
      { id: 'gate', x: 452, y: 142, w: 376, h: 376, cursor: 'hand', stand: 640, label: { en: 'The Great Gate', id: 'Gerbang Agung' } }
    ] },
  lodge: { chapter: 1, adaStart: 420, name: { en: "Keeper's Lodge", id: 'Pondok Penjaga' },
    npcs: [{ who: 'tomas', x: 800 }],
    hotspots: [
      { id: 'fireplace', x: 55, y: 225, w: 215, h: 300, cursor: 'hand', stand: 330, label: { en: 'Fireplace', id: 'Perapian' } },
      { id: 'logbook', x: 588, y: 434, w: 108, h: 44, cursor: 'look', stand: 640, label: { en: 'Lodge Logbook', id: 'Buku Catatan Pondok' } },
      { id: 'tomas', x: 752, y: 372, w: 100, h: 234, cursor: 'talk', stand: 712, label: { en: 'Tomas Reed', id: 'Tomas Reed' } },
      { id: 'cabinet', x: 950, y: 350, w: 150, h: 190, cursor: 'hand', stand: 905, label: { en: 'Cabinet', id: 'Lemari' } },
      { id: 'barrel', x: 826, y: 448, w: 104, h: 112, cursor: 'hand', stand: 790, label: { en: 'Water Barrel', id: 'Tong Air' } },
      { id: 'cot', x: 296, y: 470, w: 178, h: 70, cursor: 'hand', stand: 385, label: { en: "Tomas's Cot", id: 'Ranjang Tomas' } }
    ] },
  study: { chapter: 2, adaStart: 380, name: { en: "Thorne's Study", id: 'Ruang Kerja Thorne' },
    npcs: [],
    hotspots: [
      { id: 'desk', x: 470, y: 420, w: 330, h: 130, cursor: 'look', stand: 640, label: { en: "Thorne's Desk", id: 'Meja Thorne' } },
      { id: 'safe', x: 992, y: 330, w: 152, h: 180, cursor: 'hand', stand: 950, label: { en: 'Iron Safe', id: 'Brankas Besi' } },
      { id: 'painting', x: 232, y: 104, w: 158, h: 168, cursor: 'look', stand: 330, label: { en: 'Painting of the Tower', id: 'Lukisan Menara' } },
      { id: 'wallclock', x: 824, y: 88, w: 124, h: 128, cursor: 'look', stand: 860, label: { en: 'Stopped Wall Clock', id: 'Jam Dinding yang Berhenti' } },
      { id: 'shelf', x: 30, y: 150, w: 130, h: 380, cursor: 'look', stand: 210, label: { en: 'Bookshelf', id: 'Rak Buku' } }
    ] },
  library: { chapter: 2, adaStart: 380, name: { en: 'Library of Hours', id: 'Perpustakaan Jam' },
    npcs: [],
    hotspots: [
      { id: 'book:midnight', x: 596, y: 300, w: 48, h: 92, cursor: 'hand', stand: 580, label: { en: 'The Book of Midnight', id: 'Kitab Tengah Malam' } },
      { id: 'book:dusk', x: 542, y: 300, w: 48, h: 92, cursor: 'hand', stand: 520, label: { en: 'The Book of Dusk', id: 'Kitab Senja' } },
      { id: 'book:noon', x: 704, y: 300, w: 48, h: 92, cursor: 'hand', stand: 730, label: { en: 'The Book of Noon', id: 'Kitab Tengah Hari' } },
      { id: 'book:dawn', x: 650, y: 300, w: 48, h: 92, cursor: 'hand', stand: 660, label: { en: 'The Book of Dawn', id: 'Kitab Fajar' } },
      { id: 'niche', x: 580, y: 396, w: 120, h: 56, cursor: 'hand', stand: 640, label: { en: 'Sealed Niche', id: 'Ceruk Tersegel' } },
      { id: 'chair', x: 190, y: 396, w: 120, h: 150, cursor: 'look', stand: 340, label: { en: 'Reading Chair', id: 'Kursi Baca' } },
      { id: 'atlas', x: 940, y: 450, w: 100, h: 110, cursor: 'look', stand: 900, label: { en: 'Atlas Globe', id: 'Globe Atlas' } }
    ] },
  workshop: { chapter: 3, adaStart: 420, name: { en: 'Steam Workshop', id: 'Bengkel Uap' },
    npcs: [],
    hotspots: [
      { id: 'bench', x: 238, y: 420, w: 300, h: 120, cursor: 'hand', stand: 390, label: { en: 'Workbench', id: 'Meja Kerja' } },
      { id: 'fusebox', x: 96, y: 148, w: 116, h: 118, cursor: 'hand', stand: 250, label: { en: 'Fuse Box', id: 'Kotak Sekring' } },
      { id: 'valve:0', x: 880, y: 426, w: 52, h: 52, cursor: 'hand', stand: 880, label: { en: 'Valve One', id: 'Katup Satu' } },
      { id: 'valve:1', x: 987, y: 426, w: 52, h: 52, cursor: 'hand', stand: 980, label: { en: 'Valve Two', id: 'Katup Dua' } },
      { id: 'valve:2', x: 1094, y: 426, w: 52, h: 52, cursor: 'hand', stand: 1080, label: { en: 'Valve Three', id: 'Katup Tiga' } },
      { id: 'lever', x: 824, y: 440, w: 70, h: 122, cursor: 'hand', stand: 800, label: { en: 'Steam Lever', id: 'Tuas Uap' } },
      { id: 'boiler', x: 905, y: 165, w: 215, h: 200, cursor: 'look', stand: 830, label: { en: 'The Boiler', id: 'Ketel Uap' } }
    ] },
  belfry: { chapter: 3, adaStart: 420, name: { en: 'The Belfry', id: 'Menara Lonceng' },
    npcs: [],
    hotspots: [
      { id: 'clockface', x: 468, y: 90, w: 344, h: 344, cursor: 'hand', stand: 640, label: { en: 'The Great Clock', id: 'Jam Agung' } },
      { id: 'housing', x: 552, y: 428, w: 176, h: 108, cursor: 'hand', stand: 640, label: { en: 'Gear Housing', id: 'Rumah Gir' } },
      { id: 'pedestal', x: 246, y: 414, w: 116, h: 122, cursor: 'hand', stand: 380, label: { en: 'Aether Pedestal', id: 'Alas Aether' } },
      { id: 'bellrope', x: 1018, y: 238, w: 64, h: 240, cursor: 'hand', stand: 1010, label: { en: 'Bell Rope', id: 'Tali Lonceng' } },
      { id: 'tomas', x: 856, y: 372, w: 100, h: 234, cursor: 'talk', stand: 800, label: { en: 'Tomas Reed', id: 'Tomas Reed' } }
    ] }
};

export const ROOM_ORDER = ['gate', 'lodge', 'study', 'library', 'workshop', 'belfry'];

export function npcsFor(roomId, st) {
  if (roomId === 'belfry') return st.flags.crestMade || st.has('crest') ? [{ who: 'tomas', x: 905 }] : [];
  return ROOMS[roomId].npcs;
}

export function canEnter(roomId, st) {
  switch (roomId) {
    case 'gate': return { ok: true };
    case 'lodge': return st.flags.gateOpen ? { ok: true } : { ok: false, lines: 'denyLodge' };
    case 'study': return st.has('study_key') || st.flags.studyOpen ? { ok: true } : { ok: false, lines: 'denyStudy' };
    case 'library': return st.flags.studyOpen ? { ok: true } : { ok: false, lines: 'denyLibrary' };
    case 'workshop': return st.has('workshop_key') || st.flags.workshopOpen ? { ok: true } : { ok: false, lines: 'denyWorkshop' };
    case 'belfry': return st.has('crest') || st.flags.belfryOpen ? { ok: true } : { ok: false, lines: 'denyBelfry' };
  }
  return { ok: true };
}

export const QUESTS = [
  { done: s => s.flags.sawPrints, en: 'Look closely at what the rain left by the gate', id: 'Perhatikan baik-baik apa yang ditinggalkan hujan di dekat gerbang' },
  { done: s => s.has('iron_key'), en: 'Earn Mabel Crane\u2019s trust at the gate', id: 'Dapatkan kepercayaan Mabel Crane di gerbang' },
  { done: s => s.flags.gateOpen, en: 'Unlock the Great Gate', id: 'Buka Gerbang Agung' },
  { done: s => s.flags.logbookRead, en: 'Read the lodge logbook', id: 'Baca buku catatan pondok' },
  { done: s => s.has('study_key'), en: 'Find the spare study key', id: 'Temukan kunci cadangan ruang kerja' },
  { done: s => s.flags.blueprintRead, en: 'Study Thorne\u2019s blueprint on his desk', id: 'Pelajari cetak biru Thorne di mejanya' },
  { done: s => s.flags.safeOpen, en: 'Open the iron safe (the year the tower first sang)', id: 'Buka brankas besi (tahun menara pertama bernyanyi)' },
  { done: s => s.flags.shelfSolved, en: 'Solve the four Books of Hours in the library', id: 'Pecahkan empat Kitab Jam di perpustakaan' },
  { done: s => s.has('rusted_gear') || s.has('oiled_gear') || s.flags.gearIn, en: 'Take the gear from the sealed niche', id: 'Ambil gir dari ceruk tersegel' },
  { done: s => s.has('oiled_gear') || s.flags.gearIn, en: 'Oil the rusted gear (workshop bench)', id: 'Olihi gir berkarat (meja bengkel)' },
  { done: s => s.flags.powerOn, en: 'Wake the boiler: fuse in, valves 3-1-2, then the lever', id: 'Hidupkan ketel: sekring masuk, katup 3-1-2, lalu tuas' },
  { done: s => s.flags.gearIn, en: 'Fit the oiled gear into the belfry housing', id: 'Pasang gir berminyak ke rumah gir menara' },
  { done: s => s.flags.coreIn, en: 'Seat the vial of aether on its pedestal', id: 'Letakkan botol aether di alasnya' },
  { done: s => s.flags.confessed, en: 'Show Tomas the whole crest, in the belfry', id: 'Tunjukkan lambang utuh pada Tomas, di menara' },
  { done: s => s.flags.clockSet, en: 'Give the Great Clock back its stolen minute', id: 'Kembalikan menit yang dicuri pada Jam Agung' },
  { done: s => s.flags.gameWon, en: 'Ring the Century Bell', id: 'Bunyikan Lonceng Abad' }
];

export const HINTS = [
  { when: s => !s.flags.sawPrints, en: 'Rain keeps secrets badly. Something by the gate was left in a hurry — look at the ground near it.', id: 'Hujan buruk menyimpan rahasia. Sesuatu di dekat gerbang ditinggalkan terburu-buru — lihat tanah di dekatnya.' },
  { when: s => !s.has('iron_key'), en: 'Mabel will not hand over a key on a stranger\u2019s word. Show her you have seen what she saw: the footprints.', id: 'Mabel tidak akan menyerahkan kunci pada kata orang asing. Tunjukkan bahwa kau sudah melihat apa yang dia lihat: jejak kaki itu.' },
  { when: s => !s.flags.gateOpen, en: 'The iron key turns in the Great Gate. That is the only way in — the wall is far too pleased with itself.', id: 'Kunci besi itu berputar di Gerbang Agung. Itu satu-satunya jalan masuk.' },
  { when: s => !s.flags.logbookRead, en: 'Keepers write everything down. The lodge logbook sits on the table by the fire.', id: 'Penjaga menulis segalanya. Buku catatan pondok ada di meja dekat perapian.' },
  { when: s => !s.has('study_key'), en: 'The logbook says the spare study key "sleeps where Tomas sleeps". Search his cot.', id: 'Buku catatan bilang kunci cadangan ruang kerja "tidur di tempat Tomas tidur". Geledah ranjangnya.' },
  { when: s => !s.flags.blueprintRead, en: 'Thorne\u2019s desk holds his blueprint. It names both the safe\u2019s year and the boiler\u2019s valve order.', id: 'Meja Thorne menyimpan cetak birunya. Di sana tertulis tahun brankas dan urutan katup ketel.' },
  { when: s => !s.flags.safeOpen, en: 'The safe wants a year: the year the tower first sang. The blueprint on the desk remembers it.', id: 'Brankas itu minta sebuah tahun: tahun menara pertama bernyanyi. Cetak biru di meja mengingatnya.' },
  { when: s => !s.flags.shelfSolved, en: 'Four books, one order. The verse on the blueprint: Midnight sleeps first, Dusk bows, Noon stands proud, Dawn glows last.', id: 'Empat kitab, satu urutan. Syair di cetak biru: Tengah Malam tidur dulu, Senja menunduk, Tengah Hari berdiri bangga, Fajar berpendar terakhir.' },
  { when: s => !(s.has('rusted_gear') || s.has('oiled_gear') || s.flags.gearIn), en: 'When the verse is spoken in order, the lectern\u2019s niche opens. The gear sleeps inside it.', id: 'Saat syair diucapkan berurutan, ceruk di mimbar terbuka. Gir tidur di dalamnya.' },
  { when: s => !(s.has('oiled_gear') || s.flags.gearIn), en: 'Rust is just patience with the wrong ending. The workshop bench keeps an oil can — use it on the gear.', id: 'Karat hanyalah kesabaran dengan akhir yang salah. Meja bengkel menyimpan kaleng oli — pakai pada gir.' },
  { when: s => !s.flags.powerOn, en: 'Fuse in the wall box first. Then the valves, three-one-two as the blueprint says. Then, and only then, the lever.', id: 'Sekring ke kotak dinding dulu. Lalu katup, tiga-satu-dua kata cetak biru. Baru kemudian tuasnya.' },
  { when: s => !s.flags.gearIn, en: 'The belfry housing under the great face is shaped exactly like your gear. That is not a coincidence.', id: 'Rumah gir di bawah wajah agung itu berbentuk persis seperti girmu. Itu bukan kebetulan.' },
  { when: s => !s.flags.coreIn, en: 'The pedestal in the belfry is a cradle. The vial of aether from the safe is what it cradles.', id: 'Alas di menara itu sebuah buaian. Botol aether dari brankas adalah yang dibuainya.' },
  { when: s => !s.flags.confessed, en: 'Join the crest\u2019s two halves in your bag, carry it up, and let Tomas see it whole. Liars fold when the truth is in one piece.', id: 'Satukan dua separuh lambang di tasmu, bawa naik, dan biarkan Tomas melihatnya utuh. Pembohong runtuh saat kebenaran utuh jadi satu.' },
  { when: s => !s.flags.clockSet, en: 'Gear turning, aether seated, steam awake — now touch the great face and give back the minute: hands to midnight.', id: 'Gir berputar, aether terpasang, uap terjaga — sekarang sentuh wajah agung dan kembalikan menitnya: jarum ke tengah malam.' },
  { when: s => true, en: 'Everything is in place. The rope is waiting. Ring the Century Bell and give Blackmoor its year back.', id: 'Semua sudah pada tempatnya. Talinya menunggu. Bunyikan Lonceng Abad dan kembalikan tahun Blackmoor.' }
];

export const CLUES = {
  prints:  { en: '<b>Wet footprints</b> — one set, running from the gate toward the lodge, minutes before the freeze. Someone left the tower in a hurry, in the rain.', id: '<b>Jejak kaki basah</b> — satu pasang, berlari dari gerbang ke pondok, beberapa menit sebelum pembekuan. Seseorang meninggalkan menara terburu-buru, di tengah hujan.' },
  glove:   { en: '<b>A dropped glove</b> — left-handed, smelling of machine oil and coal dust. A working man\u2019s glove, not a gentleman\u2019s.', id: '<b>Sarung tangan yang jatuh</b> — tangan kiri, berbau oli mesin dan debu batu bara. Sarung tangan pekerja, bukan tuan-tuan.' },
  logbook: { en: '<b>The logbook\u2019s last page</b> — in Thorne\u2019s hand: "T. borrowed the crest again. The boy owes the Hollow Hour more than he earns. God forgive what pride makes of us."', id: '<b>Halaman terakhir buku catatan</b> — tulisan tangan Thorne: "T. meminjam lambang itu lagi. Anak itu berutang pada Hollow Hour lebih dari gajinya. Tuhan ampunilah apa yang dibuat kesombongan atas kita."' },
  blueprint:{ en: '<b>Thorne\u2019s blueprint</b> — the safe takes the year the tower first sang; the margin reads, in Thorne\u2019s hand: "she sang first in <b>1799</b>". Valves for full steam: <b>three, one, two</b>. And a verse: "First sleeps the Midnight, then Dusk bows low; Noon stands proud before Dawn\u2019s first glow."', id: '<b>Cetak biru Thorne</b> — brankas memakai tahun menara pertama bernyanyi; catatan pinggir tulisan tangan Thorne: "dia pertama bernyanyi tahun <b>1799</b>". Katup untuk uap penuh: <b>tiga, satu, dua</b>. Dan sebuah syair: "Pertama Tengah Malam tertidur, lalu Senja menunduk; Tengah Hari berdiri bangga sebelum Fajar berpendar."' },
  confession:{ en: '<b>Tomas\u2019s confession</b> — he took the crest to pay the Hollow Hour, and froze the clock to stop the debt coming due at midnight. Thorne is locked in the lodge cellar... no — Thorne climbed to stop him and fell; he is alive, sleeping off a blow, hidden in the workshop coal store.', id: '<b>Pengakuan Tomas</b> — dia mengambil lambang itu untuk membayar Hollow Hour, dan membekukan jam agar utangnya tidak jatuh tempo di tengah malam. Thorne naik untuk menghentikannya dan jatuh; dia hidup, tertidur karena pukulan, disembunyikan di gudang batu bara bengkel.' }
};

// ------------------------------------------------------------ dialogue
const L = (who, en, id) => ({ who, en, id });
export const LINES = {
  intro: [ L('ada', 'Blackmoor, New Year\u2019s Eve, 1899. Eleven forty-five — and it has been eleven forty-five for an hour.', 'Blackmoor, Malam Tahun Baru, 1899. Pukul sebelas empat puluh lima — dan sudah satu jam tetap sebelas empat puluh lima.'),
           L('ada', 'The Great Clock is frozen, Keeper Thorne is gone, and the whole city is holding its breath. My name is Ada Marlowe. I find things.', 'Jam Agung membeku, Penjaga Thorne hilang, dan seluruh kota menahan napas. Namaku Ada Marlowe. Aku menemukan hal-hal.') ],
  mabelFirst: [ L('mabel', 'Detective Marlowe? Thank heaven. I have stood in this rain an hour and the gate will not— oh. Oh, you see it too.', 'Detektif Marlowe? Syukur. Aku berdiri di hujan ini satu jam dan gerbangnya tidak mau— oh. Oh, kau juga melihatnya.'),
                L('ada', 'See what, Miss Crane?', 'Melihat apa, Nona Crane?'),
                L('mabel', 'Everything, tonight. Nothing, if you ask me straight. Look about you first — then ask me again.', 'Segalanya, malam ini. Bukan apa-apa, kalau kau bertanya langsung. Lihatlah sekelilingmu dulu — lalu tanya aku lagi.') ],
  mabelTrust: [ L('ada', 'Footprints, Miss Crane. One man, running, from this gate to the lodge — in the rain, minutes before the freeze.', 'Jejak kaki, Nona Crane. Satu orang, berlari, dari gerbang ini ke pondok — di tengah hujan, beberapa menit sebelum pembekuan.'),
                L('mabel', '...Then you see it too. My uncle did not run anywhere, Detective. Someone came OUT.', '...Berarti kau juga melihatnya. Pamanku tidak berlari ke mana pun, Detektif. Seseorang keluar dari sini.'),
                L('mabel', 'Take the gate key. And take care — Tomas Reed has been lying since the first bell he ever rang.', 'Ambillah kunci gerbangnya. Dan hati-hati — Tomas Reed sudah berbohong sejak lonceng pertama yang dia bunyikan.') ],
  mabelAgain: [ L('mabel', 'The key is yours, Detective. Whatever is in there — bring my uncle back to me.', 'Kuncinya milikmu, Detektif. Apa pun yang ada di dalam — bawa pamanku kembali padaku.') ],
  footprints: [ L('ada', 'Wet footprints, still sharp in the rain. One set only — running, not walking, away from the tower. Whoever left, left in a panic.', 'Jejak kaki basah, masih tajam di hujan. Hanya satu pasang — berlari, bukan berjalan, menjauhi menara. Siapa pun yang pergi, pergi dengan panik.') ],
  gloveGet: [ L('ada', 'A left glove, dropped mid-run. Machine oil and coal dust ground into the palm. This belongs to a man who works the tower — not one who owns it.', 'Sarung tangan kiri, jatuh di tengah lari. Oli mesin dan debu batu bara meresap di telapaknya. Ini milik orang yang bekerja di menara — bukan yang memilikinya.') ],
  pumpDry: [ L('ada', 'The yard pump. Primed and working — no bucket, no water. A detective\u2019s rule: never carry water in your hat.', 'Pompa halaman. Siap pakai — tanpa ember, tanpa air. Aturan detektif: jangan pernah membawa air dengan topi.') ],
  pumpFill: [ L('ada', 'Bucket filled to the brim. Cold enough to argue with any fire.', 'Ember terisi penuh. Cukup dingin untuk berdebat dengan api mana pun.') ],
  gateLocked: [ L('ada', 'The Great Gate. Locked, and the lock is honest — it wants its own key, held by the Keeper\u2019s family.', 'Gerbang Agung. Terkunci, dan kuncinya jujur — ia mau kunci aslinya, yang dipegang keluarga Penjaga.') ],
  gateOpen: [ L('ada', 'The key turns like it has been waiting for me. In we go.', 'Kuncinya berputar seperti sudah menungguku. Kita masuk.') ],
  denyLodge: [ L('ada', 'The Great Gate bars the way. I need its key first.', 'Gerbang Agung menghalangi jalan. Aku butuh kuncinya dulu.') ],
  denyStudy: [ L('ada', 'The study door is locked. The spare key is somewhere in the lodge — keepers always keep a spare close to sleep.', 'Pintu ruang kerja terkunci. Kunci cadangannya ada di suatu tempat di pondok — penjaga selalu menyimpan cadangan dekat tempat tidur.') ],
  denyLibrary: [ L('ada', 'The library opens off the study. Through Thorne\u2019s rooms first.', 'Perpustakaan terbuka dari ruang kerja. Lewat kamar-kamar Thorne dulu.') ],
  denyWorkshop: [ L('ada', 'The workshop wants its own key. Brass, square-bowed — the kind a safe would keep.', 'Bengkel mau kuncinya sendiri. Kuningan, kepala persegi — jenis yang disimpan brankas.') ],
  denyBelfry: [ L('ada', 'The belfry door bears the Keeper\u2019s crest for a lock. Only the whole crest will turn it — both halves, joined.', 'Pintu menara memakai lambang Penjaga sebagai kuncinya. Hanya lambang utuh yang bisa memutarnya — kedua separuh, disatukan.') ],
  fireHot: [ L('ada', 'A good fire, burning an hour with no one to tend it. Something glints in the embers — but I am not reaching into that with my good hand.', 'Api yang bagus, menyala satu jam tanpa yang menjaga. Sesuatu berkilau di bara — tapi aku tidak akan merogohnya dengan tangan baikku.') ],
  fireDouse: [ L('ada', 'Water first, pride later. The embers hiss, settle... and there — a brass crest, split clean in two. Someone threw it in the fire to be rid of it.', 'Air dulu, gengsi belakangan. Baranya mendesis, mereda... dan itu dia — lambang kuningan, terbelah bersih jadi dua. Seseorang melemparnya ke api untuk menyingkirkannya.'),
               L('ada', 'Only half, though. The other half is still out there, keeping its secret.', 'Tapi cuma separuh. Separuh lainnya masih di luar sana, menyimpan rahasianya.') ],
  fireOut: [ L('ada', 'Cold ashes now. Whatever the fire was meant to hide, I am already holding it.', 'Abu dingin sekarang. Apa pun yang mau disembunyikan api ini, sudah kupegang.') ],
  logbook: [ L('ada', '"Tower log, E. Thorne." The last entry is in a shaking hand: "T. borrowed the crest again. The boy owes the Hollow Hour more than he earns."', '"Catatan menara, E. Thorne." Entri terakhir dengan tulisan gemetar: "T. meminjam lambang itu lagi. Anak itu berutang pada Hollow Hour lebih dari gajinya."'),
             L('ada', 'And below, in pencil: "Spare study key sleeps where Tomas sleeps. God forgive what pride makes of us."', 'Dan di bawahnya, dengan pensil: "Kunci cadangan ruang kerja tidur di tempat Tomas tidur. Tuhan ampunilah apa yang dibuat kesombongan atas kita."') ],
  tomasFirst: [ L('tomas', 'D-Detective. I already told the constable — I was in the lodge all night. The clock just... stopped. Clocks do that.', 'D-Detektif. Sudah kubilang pada polisi — aku di pondok sepanjang malam. Jamnya cuma... berhenti. Jam memang begitu.'),
                L('ada', 'In my experience, Mr. Reed, clocks stop. Keepers vanish. But footprints run. We will talk again.', 'Menurut pengalamanku, Tuan Reed, jam bisa berhenti. Penjaga bisa hilang. Tapi jejak kaki berlari. Kita akan bicara lagi.') ],
  tomasAgain: [ L('tomas', 'I was here all night. Here. All night. Ask the fire, it saw me.', 'Aku di sini sepanjang malam. Di sini. Sepanjang malam. Tanya api itu, dia melihatku.') ],
  cabinet: [ L('ada', 'Coal tallies, a hymn book, and a IOU folded small: "The Hollow Hour collects at midnight, New Year. No extensions." Charming people.', 'Catatan batu bara, buku nyanyian, dan surat utang yang dilipat kecil: "Hollow Hour menagih di tengah malam, Tahun Baru. Tanpa perpanjangan." Orang-orang yang menyenangkan.') ],
  barrel: [ L('ada', 'Rainwater barrel, full and black as ink. If I need water, between this and the pump I am spoiled for choice.', 'Tong air hujan, penuh dan hitam seperti tinta. Kalau aku butuh air, antara ini dan pompa aku dimanjakan pilihan.') ],
  cotKey: [ L('ada', 'Under the cot, wrapped in a sock like a guilty secret — the spare study key. Sleep well, little key. You are evidence now.', 'Di bawah ranjang, terbungkus kaus kaki seperti rahasia bersalah — kunci cadangan ruang kerja. Tidur nyenyak, kunci kecil. Kau bukti sekarang.') ],
  cotPlain: [ L('ada', 'A working man\u2019s cot. Thin blanket, thinner pillow. Nothing hides here that a logbook has not already confessed.', 'Ranjang pekerja. Selimut tipis, bantal lebih tipis. Tidak ada yang bersembunyi di sini yang belum diakui buku catatan.') ],
  painting: [ L('ada', 'The tower, painted the year it was finished. The artist set its hands at 11:45 — one minute of pride before midnight. Thorne loved that minute.', 'Menara, dilukis tahun selesai dibangun. Pelukisnya memasang jarum di 11:45 — satu menit kebanggaan sebelum tengah malam. Thorne mencintai menit itu.') ],
  wallclock: [ L('ada', 'Every clock in this tower stopped at 11:45. Not broken — held. There is a difference, and the difference is a person.', 'Setiap jam di menara ini berhenti di 11:45. Bukan rusak — ditahan. Ada bedanya, dan bedanya adalah seseorang.') ],
  shelfStudy: [ L('ada', 'Thorne\u2019s shelves. Astronomy, metallurgy, one cookbook with a hundred turned-down pages. A man of precise hungers.', 'Rak Thorne. Astronomi, metalurgi, satu buku masak dengan seratus halaman terlipat. Pria dengan selera yang presisi.') ],
  desk: [ L('ada', 'The blueprint of the Great Clock, weighted with a teacup. Thorne\u2019s margin is a confession of its own: "she sang first in 1799" — valves three, one, two — and a verse about four books, sleeping, bowing, standing, glowing.', 'Cetak biru Jam Agung, ditindih cangkir teh. Catatan pinggir Thorne adalah pengakuan tersendiri: "dia pertama bernyanyi tahun 1799" — katup tiga, satu, dua — dan syair tentang empat kitab, tertidur, menunduk, berdiri, berpendar.') ],
  deskAgain: [ L('ada', '1799. Valves three-one-two. Midnight, Dusk, Noon, Dawn. The dead leave the best instructions.', '1799. Katup tiga-satu-dua. Tengah Malam, Senja, Tengah Hari, Fajar. Orang mati meninggalkan instruksi terbaik.') ],
  safeShut: [ L('ada', 'Four brass wheels and a century of patience. It wants a year — and I do not guess at years in front of iron.', 'Empat roda kuningan dan kesabaran seabad. Ia mau sebuah tahun — dan aku tidak menebak tahun di depan besi.') ],
  safeOpen: [ L('ada', '1-7-9-9. The tower sang first in 1799, and the safe sings now. Inside: the other half of the crest, a vial of aether — and a square-bowed workshop key.', '1-7-9-9. Menara pertama bernyanyi tahun 1799, dan brankasnya bernyanyi sekarang. Di dalam: separuh lambang lainnya, sebotol aether — dan kunci bengkel berkepala persegi.') ],
  safeEmpty: [ L('ada', 'Empty, and honest about it. Everything it guarded is already in my bag.', 'Kosong, dan jujur soal itu. Semua yang dijaganya sudah di tasku.') ],
  bookRight: [ L('ada', 'The book settles into the verse like a key into a lock.', 'Kitab itu menetap ke dalam syair seperti kunci ke lubangnya.') ],
  bookWrong: [ L('ada', 'The lectern shudders and spits every book back out of order. The verse, Marlowe. In its own order.', 'Mimbar itu bergetar dan memuntahkan semua kitab tak berurutan. Syairnya, Marlowe. Dalam urutannya sendiri.') ],
  bookDone: [ L('ada', 'Midnight, Dusk, Noon, Dawn — the whole day, spoken in order. And behind the lectern, a niche sighs open.', 'Tengah Malam, Senja, Tengah Hari, Fajar — satu hari utuh, diucapkan berurutan. Dan di balik mimbar, sebuah ceruk terbuka mendesah.') ],
  nicheShut: [ L('ada', 'A sealed niche, flush with the lectern. It will open for the verse, and only for the verse.', 'Ceruk tersegel, rata dengan mimbar. Ia akan terbuka untuk syair itu, dan hanya untuk syair itu.') ],
  nicheGear: [ L('ada', 'The Great Clock\u2019s missing gear, sleeping in velvet like a jewel. Rusted half to lace — but the workshop can argue with rust.', 'Gir Jam Agung yang hilang, tertidur di beludru seperti permata. Berkarat setengahnya — tapi bengkel bisa berdebat dengan karat.') ],
  chair: [ L('ada', 'Thorne\u2019s reading chair, worn to his shape. A bookmark at the verse of hours — he read his own puzzle to sleep.', 'Kursi baca Thorne, aus mengikuti bentuknya. Penanda di syair jam — dia membaca teka-tekinya sendiri sampai tertidur.') ],
  atlas: [ L('ada', 'An atlas of everywhere the bells can be heard. Blackmoor is marked with a brass pin and, in pencil, a small proud star.', 'Atlas semua tempat lonceng bisa terdengar. Blackmoor ditandai pin kuningan dan, dengan pensil, bintang kecil yang bangga.') ],
  benchGet: [ L('ada', 'The bench keeps its tools like a altar: an oil can, still full — and a copper fuse, spare, bright as a new penny.', 'Meja ini menyimpan perkakasnya seperti altar: kaleng oli, masih penuh — dan sekring tembaga, cadangan, cerah seperti koin baru.') ],
  benchAgain: [ L('ada', 'Everything useful has already volunteered. The rest is rust and good intentions.', 'Semua yang berguna sudah sukarela ikut. Sisanya karat dan niat baik.') ],
  fuseIn: [ L('ada', 'The fuse seats home with a click like a held breath let go. One green eye opens on the box.', 'Sekringnya menetap dengan bunyi klik seperti napas tertahan yang dilepas. Satu mata hijau terbuka di kotaknya.') ],
  fuseboxNo: [ L('ada', 'The fuse box is dark and empty-socketed. It wants a copper fuse before it wants anything else.', 'Kotak sekring gelap dan soketnya kosong. Ia mau sekring tembaga sebelum mau apa pun.') ],
  valveTurn: [ L('ada', 'The wheel turns with a shriek of old iron. Somewhere above, a pipe changes its mind.', 'Rodanya berputar dengan jeritan besi tua. Di suatu tempat di atas, sebuah pipa berubah pikiran.') ],
  valveSet: [ L('ada', 'Three, one, two — and the boiler\u2019s gauge needle climbs like it remembers being young. The steam is balanced.', 'Tiga, satu, dua — dan jarum pengukur ketel naik seperti ingat masa mudanya. Uapnya sudah seimbang.') ],
  leverEarly: [ L('ada', 'I could pull it, and the boiler could laugh at me. Fuse first, valves true — then the lever.', 'Aku bisa menariknya, dan ketelnya bisa menertawakanku. Sekring dulu, katup benar — baru tuasnya.') ],
  leverOn: [ L('ada', 'The lever goes down like a full stop. The boiler wakes with a sound like the whole tower clearing its throat.', 'Tuasnya turun seperti titik penuh. Ketelnya bangun dengan suara seperti seluruh menara berdehem.') ],
  leverAgain: [ L('ada', 'Steam up, pressure true. The tower has a pulse again.', 'Uap naik, tekanan benar. Menara ini punya denyut lagi.') ],
  boiler: [ L('ada', 'The boiler of the Great Clock. It does not drive the hands — it drives the bell\u2019s hammer, and the chime that tells Blackmoor what hour it has survived.', 'Ketel Jam Agung. Ia tidak menggerakkan jarum — ia menggerakkan palu lonceng, dan dentang yang memberitahu Blackmoor jam berapa yang sudah mereka lewati.') ],
  combineCrest: [ L('ada', 'The two halves meet along the break like they were never parted. The Keeper\u2019s crest — whole, and heavier than brass should be.', 'Dua separuh itu bertemu di patahan seperti tak pernah terpisah. Lambang Penjaga — utuh, dan lebih berat dari yang seharusnya untuk kuningan.') ],
  oilGear: [ L('ada', 'Oil, patience, and a rag of my good scarf. The rust gives up its claim — the gear turns in my hand like it is grateful.', 'Oli, kesabaran, dan kain dari syal baikku. Karat menyerahkan klaimnya — gir itu berputar di tanganku seperti berterima kasih.') ],
  noCombine: [ L('ada', 'Those two have no business together. Even my bag has standards.', 'Dua benda itu tidak punya urusan bersama. Tasku pun punya standar.') ],
  housingEmpty: [ L('ada', 'The gear housing, open and empty as a held note. It is shaped for one gear, and one only.', 'Rumah gir, terbuka dan kosong seperti nada yang ditahan. Bentuknya untuk satu gir, dan hanya satu.') ],
  housingRust: [ L('ada', 'Not like that — rusted solid, it would tear the train apart. The workshop first. Oil is cheaper than miracles.', 'Tidak begitu — berkarat padat, ia akan merobek rangkaiannya. Bengkel dulu. Oli lebih murah dari mukjizat.') ],
  gearIn: [ L('ada', 'The gear seats into the train with a sound like a word the tower has been trying to say all night.', 'Gir itu menetap ke rangkaiannya dengan bunyi seperti kata yang sejak tadi malam coba diucapkan menara ini.') ],
  pedestalEmpty: [ L('ada', 'A cradle of brass rails, sized for something precious and bottled. The aether, when I find it, sleeps here.', 'Buaian rel kuningan, seukuran sesuatu yang berharga dan terbottol. Aether, kalau kutemukan, tidur di sini.') ],
  coreIn: [ L('ada', 'The vial clicks into its cradle and lights from inside, the blue of deep water. The tower notices. So do I.', 'Botol itu berklik ke buaiannya dan menyala dari dalam, biru air dalam. Menara ini menyadarinya. Aku juga.') ],
  clockEarly: [ L('ada', 'I will not move those hands on hope. Gear, aether, steam — the clock gets its minute back when the tower can keep it.', 'Aku tidak akan menggerakkan jarum itu dengan harapan. Gir, aether, uap — jam ini mendapat menitnya kembali saat menara bisa menjaganya.') ],
  clockSet: [ L('ada', 'Eleven forty-five... eleven fifty... midnight. There. The stolen minute, returned to its owner — and the tower exhales a hundred held breaths.', 'Sebelas empat puluh lima... sebelas lima puluh... tengah malam. Nah. Menit yang dicuri, dikembalikan ke pemiliknya — dan menara ini menghembuskan seratus napas tertahan.') ],
  tomasBelfry: [ L('tomas', 'You — you should not be up here. No one should. Not tonight.', 'Kau — kau tidak seharusnya di atas sini. Tidak ada yang boleh. Tidak malam ini.') ],
  confession: [ L('ada', 'Look at it, Tomas. Whole. The crest you broke and burned and buried in a safe — carried up here by the woman you lied to at the gate.', 'Lihat ini, Tomas. Utuh. Lambang yang kau patahkan, bakar, dan kubur di brankas — dibawa naik ke sini oleh perempuan yang kau bohongi di gerbang.'),
                L('tomas', '...The Hollow Hour holds my note. Midnight, New Year — that was the term. If the bell never rang, the debt never fell due. I only meant to STOP it. One night!', '...Hollow Hour memegang surat utangku. Tengah malam, Tahun Baru — itu jatuh temponya. Kalau loncengnya tak pernah berbunyi, utangnya tak pernah jatuh tempo. Aku cuma mau MENGHENTIKANNYA. Satu malam!'),
                L('tomas', 'Thorne came up to stop ME. There was a fall — he is alive, detective, I swear it on the bell. Sleeping it off in the coal store, where I hid him like the coward I am.', 'Thorne naik untuk menghentikanKU. Ada jatuh — dia hidup, detektif, sumpah demi lonceng. Tertidur memulihkan diri di gudang batu bara, tempat kusembunyikan dia seperti pengecutnya aku.'),
                L('ada', 'Then hear this, Tomas Reed. Debts fall due. Bells ring. And keepers wake up. Help me ring it — and tell the magistrate the rest yourself.', 'Kalau begitu dengar ini, Tomas Reed. Utang jatuh tempo. Lonceng berbunyi. Dan penjaga terbangun. Bantu aku membunyikannya — dan ceritakan sisanya pada hakim sendiri.') ],
  ropeEarly: [ L('ada', 'Not yet. A bell rung over a frozen clock is just noise — and Blackmoor has had enough noise.', 'Belum. Lonceng yang dibunyikan di atas jam beku hanyalah kegaduhan — dan Blackmoor sudah cukup gaduh.') ],
  ropeConfessFirst: [ L('ada', 'One thing first. There is a man downstairs in this tower of lies who owes the truth a hearing — Tomas. The crest, whole, in front of him.', 'Satu hal dulu. Ada orang di menara kebohongan ini yang berutang pendengaran pada kebenaran — Tomas. Lambang itu, utuh, di hadapannya.') ],
  ending: [ L('ada', 'Midnight. The Century Bell takes the hour apart and puts it back together over a waking city — and somewhere below, an old keeper opens his eyes.', 'Tengah malam. Lonceng Abad membongkar jam itu dan menyusunnya kembali di atas kota yang terbangun — dan di suatu tempat di bawah, seorang penjaga tua membuka matanya.'),
            L('ada', 'Case closed, Blackmoor. The minute is back where it belongs: in everybody\u2019s hands.', 'Kasus ditutup, Blackmoor. Menit itu kembali ke tempatnya: di tangan semua orang.') ]
};

// ------------------------------------------------------------ actions
// ctx: { st, say(key), give(item), consume(item), has(item), setFlag(k),
//        clue(key), sfx(name), goto(room), finish(), selected() }
export const ACTIONS = {
  'gate:footprints': c => { c.setFlag('sawPrints'); c.clue('prints'); c.say('footprints'); },
  'gate:glove': c => {
    if (!c.st.has('glove')) { c.give('glove'); c.clue('glove'); }
    c.say('gloveGet');
  },
  'gate:mabel': c => {
    if (!c.st.flags.sawPrints) c.say('mabelFirst');
    else if (!c.st.has('iron_key')) { c.say('mabelTrust'); c.give('iron_key'); }
    else c.say('mabelAgain');
  },
  'gate:pump': c => {
    if (c.st.has('bucket') && !c.st.flags.bucketFull) { c.setFlag('bucketFull'); c.sfx('steam'); c.say('pumpFill'); }
    else c.say('pumpDry');
  },
  'gate:gate': c => {
    if (c.st.flags.gateOpen) { c.goto('lodge'); return; }
    if (c.st.has('iron_key')) { c.setFlag('gateOpen'); c.sfx('unlock'); c.say('gateOpen', () => c.goto('lodge')); }
    else c.say('gateLocked');
  },
  'lodge:fireplace': c => {
    if (c.st.flags.fireOut) { c.say('fireOut'); return; }
    if (c.st.flags.bucketFull) { c.setFlag('fireOut'); c.setFlag('bucketFull', false); c.sfx('steam'); c.say('fireDouse'); c.give('crest_half'); }
    else c.say('fireHot');
  },
  'lodge:logbook': c => { if (!c.st.flags.logbookRead) { c.setFlag('logbookRead'); c.clue('logbook'); } c.say('logbook'); c.sfx('paper'); },
  'lodge:tomas': c => { c.say(c.st.flags.logbookRead ? 'tomasAgain' : 'tomasFirst'); },
  'lodge:cabinet': c => { c.say('cabinet'); c.sfx('paper'); },
  'lodge:barrel': c => {
    if (!c.st.has('bucket')) { c.give('bucket'); c.say('barrel'); return; }
    if (!c.st.flags.bucketFull) { c.setFlag('bucketFull'); c.say('pumpFill'); } else c.say('barrel');
  },
  'lodge:cot': c => {
    if (c.st.flags.logbookRead && !c.st.has('study_key')) { c.give('study_key'); c.say('cotKey'); }
    else c.say('cotPlain');
  },
  'study:painting': c => { c.clue('prints'); c.say('painting'); },
  'study:wallclock': c => { c.say('wallclock'); },
  'study:shelf': c => { c.say('shelfStudy'); },
  'study:desk': c => {
    if (!c.st.flags.blueprintRead) { c.setFlag('blueprintRead'); c.clue('blueprint'); }
    c.say(c.st.flags.blueprintRead && c.st.flags.deskAgain ? 'deskAgain' : 'desk');
    c.setFlag('deskAgain'); c.sfx('paper');
  },
  'study:safe': c => {
    if (c.st.flags.safeOpen) { c.say('safeEmpty'); return; }
    if (!c.st.flags.blueprintRead) { c.say('safeShut'); return; }
    c.setFlag('safeOpen'); c.sfx('unlock'); c.say('safeOpen');
    c.give('crest_half2'); c.give('aether'); c.give('workshop_key');
  },
  'library:chair': c => { c.say('chair'); },
  'library:atlas': c => { c.say('atlas'); },
  'library:niche': c => {
    if (!c.st.flags.shelfSolved) { c.say('nicheShut'); return; }
    if (!c.st.flags.gearTaken) { c.setFlag('gearTaken'); c.give('rusted_gear'); c.sfx('pickup'); c.say('nicheGear'); }
  },
  'workshop:bench': c => {
    if (!c.st.flags.benchSearched) { c.setFlag('benchSearched'); c.give('oil_can'); c.give('fuse'); c.say('benchGet'); }
    else c.say('benchAgain');
  },
  'workshop:fusebox': c => {
    if (c.st.flags.fuseIn) { c.say('leverAgain'); return; }
    if (c.st.has('fuse')) { c.consume('fuse'); c.setFlag('fuseIn'); c.sfx('lock'); c.say('fuseIn'); }
    else c.say('fuseboxNo');
  },
  'workshop:lever': c => {
    if (c.st.flags.powerOn) { c.say('leverAgain'); return; }
    if (c.st.flags.fuseIn && c.st.flags.steamReady) { c.setFlag('powerOn'); c.sfx('chime'); c.say('leverOn'); }
    else { c.sfx('error'); c.say('leverEarly'); }
  },
  'workshop:boiler': c => { c.say('boiler'); },
  'belfry:housing': c => {
    if (c.st.flags.gearIn) { c.say('leverAgain'); return; }
    if (c.st.has('oiled_gear')) { c.consume('oiled_gear'); c.setFlag('gearIn'); c.sfx('gear'); c.say('gearIn'); return; }
    if (c.st.has('rusted_gear')) { c.sfx('error'); c.say('housingRust'); return; }
    c.say('housingEmpty');
  },
  'belfry:pedestal': c => {
    if (c.st.flags.coreIn) { c.say('leverAgain'); return; }
    if (c.st.has('aether')) { c.consume('aether'); c.setFlag('coreIn'); c.sfx('chime'); c.say('coreIn'); }
    else c.say('pedestalEmpty');
  },
  'belfry:clockface': c => {
    if (c.st.flags.clockSet) { c.say('ropeEarly'); return; }
    if (c.st.flags.gearIn && c.st.flags.coreIn && c.st.flags.powerOn) { c.setFlag('clockSet'); c.sfx('chime'); c.say('clockSet'); }
    else { c.sfx('error'); c.say('clockEarly'); }
  },
  'belfry:tomas': c => {
    if (!c.st.flags.confessed) {
      if (c.st.has('crest')) { c.say('confession', () => {}); c.setFlag('confessed'); c.clue('confession'); }
      else c.say('tomasBelfry');
    } else c.say('tomasAgain');
  },
  'belfry:bellrope': c => {
    if (!c.st.flags.clockSet) { c.say('ropeEarly'); return; }
    if (!c.st.flags.confessed) { c.say('ropeConfessFirst'); return; }
    c.sfx('bell'); c.say('ending', () => c.finish());
  }
};

// book and valve spots are pattern actions, handled by the engine with
// these two helpers so the order logic lives beside the writing.
export function pressBook(c, bookId) {
  const done = c.st.shelfDone || [];
  if (done.includes(bookId)) { c.say('bookRight'); return; }
  const next = BOOK_ORDER[done.length];
  if (bookId === next) {
    done.push(bookId); c.st.shelfDone = done; c.sfx('lock');
    if (done.length === BOOK_ORDER.length) { c.setFlag('shelfSolved'); c.say('bookDone'); }
    else c.say('bookRight');
  } else {
    c.st.shelfDone = []; c.sfx('error'); c.say('bookWrong');
  }
}

export function turnValve(c, idx) {
  const v = c.st.valves || [0, 0, 0];
  v[idx] = (v[idx] + 1) % 4;
  c.st.valves = v;
  c.st.valveSum = v.reduce((a, b) => a + b, 0);
  c.sfx('gear');
  if (v.join(',') === VALVE_TARGET.join(',')) {
    if (!c.st.flags.steamReady) { c.setFlag('steamReady'); c.sfx('steam'); c.say('valveSet'); return; }
  }
  c.say('valveTurn');
}

export const COMBINES = [
  { a: 'crest_half', b: 'crest_half2', make: 'crest', keep: [], lines: 'combineCrest', flag: 'crestMade' },
  { a: 'rusted_gear', b: 'oil_can', make: 'oiled_gear', keep: ['oil_can'], lines: 'oilGear', flag: 'gearOiled' }
];

export const CHAPTER_CARDS = {
  1: { en: ['CHAPTER 1 OF 3', 'The Locked Gate', 'The iron gate of the Great Clock is shut fast. Speak with Mabel Crane, search the Keeper\u2019s lodge, and find a way inside the tower.'],
       id: ['BABAK 1 DARI 3', 'Gerbang yang Terkunci', 'Gerbang besi Jam Agung tertutup rapat. Bicaralah dengan Mabel Crane, selidiki Pondok Penjaga, dan temukan jalan masuk ke menara.'] },
  2: { en: ['CHAPTER 2 OF 3', 'The Keeper\u2019s Hours', 'Thorne\u2019s study and the Library of Hours keep the tower\u2019s memory: a blueprint, a safe, and four books that only speak in order.'],
       id: ['BABAK 2 DARI 3', 'Jam-Jam Sang Penjaga', 'Ruang kerja Thorne dan Perpustakaan Jam menyimpan ingatan menara: cetak biru, brankas, dan empat kitab yang hanya bicara berurutan.'] },
  3: { en: ['CHAPTER 3 OF 3', 'The Stolen Minute', 'Steam, aether, and one whole crest. Wake the boiler, climb to the belfry, and give Blackmoor back its midnight.'],
       id: ['BABAK 3 DARI 3', 'Menit yang Dicuri', 'Uap, aether, dan satu lambang utuh. Bangunkan ketelnya, naik ke menara lonceng, dan kembalikan tengah malam Blackmoor.'] }
};
