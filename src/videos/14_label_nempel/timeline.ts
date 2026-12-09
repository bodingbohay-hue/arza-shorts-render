// TIMELINE: "Label Harga Nempel di Punggung Dira" - 42 dtk, 9 beat, 30fps
// (naskah stok bagian 3 revisi anti-template 2026-12-10; proof lama 11 gugur).
// Narasi Rehan final tersambung (AUDIO.voice); WORDS di-retime dari
// ucapan asli (word-timestamp faster-whisper, tempo maks 1,10).
// Laporan: suara-referensi/rehan-label-nempel-laporan.md.
export const FPS = 30;
export const OLD_TOTAL = 1260;
export const WORDS: [string, number, number][] = [
  ["Labelnya", 0.025, 0.529], ["terbang,", 0.529, 1.034], ["nempel", 1.034, 2.0], ["di", 2.0, 2.11],
  ["punggung", 2.11, 2.466], ["Dira!", 2.466, 2.789], ["Dira", 3.031, 3.466], ["jalan", 3.466, 3.803],
  ["santai", 3.803, 4.185], ["saja,", 4.185, 4.503], ["pembeli", 4.503, 5.51], ["di", 5.51, 5.664],
  ["belakangnya", 5.664, 6.334], ["mulai", 6.334, 6.819], ["menunjuk-nunjuk.", 6.819, 7.781], ["Arza", 8.035, 8.435],
  ["mengejar", 8.435, 8.991], ["sambil", 8.991, 9.374], ["melambai.", 9.374, 10.037], ["‘Dira,", 10.037, 10.73],
  ["berhenti!", 10.73, 11.352], ["Ada", 11.352, 11.963], ["label", 11.963, 12.444], ["di", 12.444, 12.559],
  ["punggungmu!’", 12.559, 13.071], ["Dira", 13.253, 13.732], ["berputar-putar", 13.732, 14.885], ["mencarinya,", 14.885, 15.639],
  ["labelnya", 15.639, 16.87], ["ikut", 16.87, 17.506], ["berputar", 17.506, 18.129], ["terus.", 18.129, 18.387],
  ["Pembeli", 18.969, 19.588], ["menunjuk", 19.588, 20.126], ["rak", 20.126, 20.398], ["roti", 20.398, 20.839],
  ["yang", 20.839, 21.034], ["kosong,", 21.034, 21.713], ["lalu", 21.713, 22.605], ["punggung", 22.605, 23.232],
  ["Dira.", 23.232, 23.658], ["Akhirnya", 25.03, 25.693], ["Dira", 25.693, 26.279], ["berhenti.", 26.279, 26.767],
  ["Labelnya", 26.767, 28.057], ["dilepas", 28.057, 28.626], ["Arza", 28.626, 29.051], ["pelan-pelan,", 29.051, 29.89],
  ["utuh.", 29.89, 30.68], ["Labelnya", 31.036, 31.69], ["kembali", 31.69, 32.173], ["ke", 32.173, 32.352],
  ["rak,", 32.352, 32.607], ["pembeli", 32.607, 33.57], ["langsung", 33.57, 34.191], ["mengambil", 34.191, 34.717],
  ["rotinya.", 34.717, 35.191], ["Nempel", 35.962, 36.453], ["diam-diam,", 36.453, 37.285], ["bikin", 37.285, 38.025],
  ["bingung.", 38.025, 38.634], ["Jangan", 38.972, 39.306], ["lupa", 39.306, 39.596], ["like,", 39.596, 39.889],
  ["subscribe,", 39.889, 40.841], ["dan", 40.841, 41.206], ["komen", 41.206, 41.543], ["ya.", 41.543, 41.736],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23],
  [24, 24], [25, 27], [28, 30], [31, 31], [32, 34], [35, 37], [38, 40], [41, 43],
  [44, 46], [47, 48], [49, 51], [52, 54], [55, 56], [57, 59], [60, 60], [61, 63],
  [64, 66], [67, 67],
  ];
export const SHOT_START: Record<string, number> = { nempel: 0, tunjuk: 90, kejar: 240, putar: 390, rakkosong: 570, lepas: 750, pasang: 930, payoff: 1080, cta: 1170 };
export const SHOT_REAL: Record<string, number> = { nempel: 0.0, tunjuk: 3.0, kejar: 8.0, putar: 13.0, rakkosong: 19.0, lepas: 25.0, pasang: 31.0, payoff: 36.0, cta: 39.0 };
export const END_REAL = 42.0;
export const VOICE_END = 42.0;
export const WARP: [number, number][] = [[0, 0], [42.0, 42.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
