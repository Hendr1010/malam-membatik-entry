// story.js — the puzzle chain and the lines Ningrum speaks.
// Puzzles come from the story (wax, dye, dry, deliver), never from combining everything.
// Ningrum remembers what already happened: repeat clicks get memory lines, not the first line.
export const OBJECTIVES = [
  'Tujuan: ambil canting, lalu beri pola pada kain putih',
  'Tujuan: celup kain berpola ke tong nila',
  'Tujuan: jemur kain nila di tali jemuran',
  'Tujuan: serahkan batik jadi pada Pak Darma',
  'Selesai! Batik sudah terjual.',
];

export function freshState() {
  return {
    stage: 0,            // 0 wax, 1 dye, 2 dry, 3 deliver, 4 won
    cantingTaken: false,
    clothTaken: false,   // cloth leaves the table once waxed (it lives in the inventory)
    clothStage: 0,       // 0 plain, 1 waxed, 2 dyed
    clothOnLine: false,
    dipping: false,      // brief animation flag while the cloth is in the vat
    radioOn: false,
    catPetted: false,
    darmaHere: false,
    walked: 0,
  };
}

// Returns { say: [speaker, text], done: boolean } — done means the stage advanced.
export function useHotspot(state, id) {
  switch (id) {
    case 'canting':
      if (state.cantingTaken) return { say: ['Ningrum', 'Cantingnya sudah di tanganku. Sekarang, pola parang untuk kain ini.'] };
      state.cantingTaken = true;
      return { say: ['Ningrum', 'Canting panas, lilin siap. Pola parang ini warisan Ibu — tanganku masih ingat geraknya.'] };
    case 'kain': {
      if (state.stage !== 0) return { say: ['Ningrum', 'Kainnya sudah berpola. Jangan diulang, nanti lilinnya menumpuk.'] };
      if (!state.cantingTaken) return { say: ['Ningrum', 'Kain putih ini menunggu pola. Ambil canting dulu.'] };
      state.clothStage = 1; state.clothTaken = true; state.stage = 1;
      return { say: ['Ningrum', 'Selesai! Garis parangnya rapi. Sekarang celup ke tong nila — lilin akan menahan warnanya.'], done: true };
    }
    case 'vat': {
      if (state.stage !== 1) return { say: ['Ningrum', 'Tong nila ini dalam sekali. Hati-hati, warnanya nempel di mana-mana.'] };
      state.dipping = true;
      setTimeout(() => { state.dipping = false; }, 1400);
      state.clothStage = 2; state.stage = 2;
      return { say: ['Ningrum', 'Lihat — kainnya keluar biru tua, polanya tetap putih. Nila memang tidak pernah bohong.'], done: true };
    }
    case 'line': {
      if (state.stage !== 2) return { say: ['Ningrum', 'Tali jemuran ini saksi semua kainku. Yang ini belum saatnya dijemur.'] };
      state.clothOnLine = true; state.stage = 3; state.darmaHere = true;
      return { say: ['Ningrum', 'Angin senja akan mengeringkannya. Eh — itu suara motor Pak Darma! Dia datang lebih cepat.'], done: true };
    }
    case 'darma': {
      if (state.stage !== 3) return { say: ['Pak Darma', 'Belum, Ningrum, saya masih di jalan. Sabar, ya!'] };
      state.stage = 4;
      return { say: ['Pak Darma', 'Masya Allah... persis seperti batik almarhumah istri saya. Ini hadiah paling pantas. Terima kasih, Ningrum!'], done: true, won: true };
    }
    case 'cat':
      state.catPetted = true;
      return { say: ['Ningrum', state.stage >= 2
        ? 'Kembang, jangan tidur di kain jemuran, ya. Kamu sudah mengawasi dari tadi — terima kasih.'
        : 'Kembang selalu tidur di bangku ini tiap aku membatik. Katanya, dengkurnya bikin lilin cepat kering.'] };
    case 'radio':
      state.radioOn = !state.radioOn;
      return { say: ['Ningrum', state.radioOn
        ? 'Gamelan pelan-pelan dari radio tua ini. Dulu Ibu juga membatik sambil mendengarkan ini.'
        : 'Radio dimatikan. Hening juga enak — hanya suara jangkrik dari jendela.'] };
    case 'window':
      return { say: ['Ningrum', state.stage >= 3
        ? 'Senja sudah jadi malam. Lampu-lampu kampung menyala satu-satu — dan batik kita sudah laku.'
        : 'Langit jingga, daun pisang bergoyang. Kalau senja begini, pola batik seperti ikut bernapas.'] };
    default:
      return { say: ['Ningrum', 'Hmm, itu tidak ada di rencanaku malam ini.'] };
  }
}

export function idleLine(state) {
  if (state.stage === 0 && !state.cantingTaken) return 'Canting di meja, kain putih menunggu pola. Pak Darma datang malam ini.';
  if (state.stage === 0) return 'Canting di tangan. Sekarang beri pola pada kain putih di meja.';
  if (state.stage === 1) return 'Kain sudah berpola. Celup ke tong nila di kanan.';
  if (state.stage === 2) return 'Kain sudah biru nila. Jemur di tali jemuran.';
  if (state.stage === 3) return 'Pak Darma sudah di pintu! Serahkan batiknya.';
  return 'Batik terjual. Malam ini milik Ningrum.';
}
