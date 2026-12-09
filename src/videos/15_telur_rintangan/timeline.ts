// TIMELINE: "Telur Retak, Jalan Pulang Penuh Rintangan" - 43 dtk, 9 beat,
// 30fps (naskah stok bagian 5 revisi anti-template 2026-12-10).
// Narasi Rehan final tersambung (AUDIO.voice); WORDS (70 kata) di-retime
// dari ucapan asli (word-timestamp faster-whisper, tempo maks 1,10).
// Laporan: suara-referensi/rehan-telur-rintangan-laporan.md. Aksi kunci dirancang mendarat di kata: "retak" ~1,2 dtk,
// "bergoyang" ~13,0, "menggeser" ~14,6, "berhenti/miring" ~22,9-24,8,
// "Sampai" ~32,1 (telur turun sesudahnya), CTA persis beat terakhir.
export const FPS = 30;
export const OLD_TOTAL = 1290;
export const WORDS: [string, number, number][] = [
  ["Krek!", 0.061, 0.331], ["Telurnya", 0.331, 1.337], ["retak", 1.337, 1.871], ["di", 1.871, 2.019],
  ["tangan", 2.019, 2.338], ["Arza.", 2.338, 2.765], ["Arza", 3.041, 3.493], ["berjalan", 3.493, 4.047],
  ["pelan", 4.047, 4.732], ["sekali,", 4.732, 5.089], ["Dira", 5.089, 6.051], ["membuka", 6.051, 6.633],
  ["jalan", 6.633, 7.102], ["di", 7.102, 7.246], ["depannya.", 7.246, 7.645], ["Ada", 8.026, 8.305],
  ["karung", 8.305, 8.859], ["menghalangi", 8.859, 9.483], ["jalan.", 9.483, 10.081], ["Satu", 10.081, 10.864],
  ["langkah", 10.864, 11.309], ["hati-hati,", 11.309, 11.895], ["telurnya", 11.895, 12.981], ["bergoyang.", 12.981, 13.754],
  ["Dira", 14.024, 14.451], ["menggeser", 14.451, 15.105], ["kotak", 15.105, 15.58], ["dari", 15.58, 15.945],
  ["jalur.", 15.945, 16.624], ["‘Terus,", 16.624, 17.428], ["Za,", 17.428, 17.687], ["sedikit", 17.687, 18.311],
  ["lagi.’", 18.311, 18.647], ["Keranjang", 19.996, 20.487], ["lewat", 20.487, 20.89], ["di", 20.89, 21.01],
  ["belakangnya!", 21.01, 21.669], ["Arza", 21.669, 22.406], ["berhenti,", 22.406, 22.879], ["telurnya", 22.879, 23.873],
  ["miring,", 23.873, 24.361], ["lalu", 24.361, 25.126], ["stabil.", 25.126, 25.533], ["Wadahnya", 25.98, 26.647],
  ["sudah", 26.647, 26.891], ["terlihat", 26.891, 27.536], ["di", 27.536, 27.669], ["ujung.", 27.669, 28.224],
  ["Langkah", 28.224, 29.202], ["Arza", 29.202, 29.824], ["makin", 29.824, 30.402], ["kecil.", 30.402, 31.002],
  ["Sampai.", 32.024, 32.803], ["Telurnya", 32.803, 34.004], ["utuh,", 34.004, 34.515], ["tidak", 34.515, 35.092],
  ["pecah", 35.092, 35.788], ["sama", 35.788, 35.974], ["sekali.", 35.974, 36.447], ["Pelan-pelan,", 36.984, 37.797],
  ["asal", 37.797, 38.462], ["sampai", 38.462, 39.031], ["selamat.", 39.031, 39.608], ["Jangan", 39.984, 40.299],
  ["lupa", 40.299, 40.589], ["like,", 40.589, 40.882], ["subscribe,", 40.882, 41.8], ["dan", 41.8, 42.183],
  ["komen", 42.183, 42.542], ["ya.", 42.542, 42.747],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 14],
  [15, 16], [17, 18], [19, 20], [21, 22], [23, 24], [25, 26], [27, 28], [29, 30],
  [31, 32], [33, 33], [34, 35], [36, 37], [38, 39], [40, 41], [42, 43], [44, 45],
  [46, 47], [48, 49], [50, 51], [52, 52], [53, 54], [55, 56], [57, 58], [59, 59],
  [60, 61], [62, 63], [64, 65], [66, 67], [68, 69],
];
export const SHOT_START: Record<string, number> = {retak: 0, jalan: 90, karung: 240, kotak: 420, keranjang: 600, wadah: 780, turunkan: 960, payoff: 1110, cta: 1200};
export const SHOT_REAL: Record<string, number> = {retak: 0.0, jalan: 3.0, karung: 8.0, kotak: 14.0, keranjang: 20.0, wadah: 26.0, turunkan: 32.0, payoff: 37.0, cta: 40.0};
export const END_REAL = 43.0;
export const VOICE_END = 43.0;
export const WARP: [number, number][] = [[0, 0], [43.0, 43.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
