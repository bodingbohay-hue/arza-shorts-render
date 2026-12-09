// TIMELINE: "Keranjang Nyangkut di Pintu" - 43 dtk, 9 beat, 30fps
// (naskah stok bagian 4, 2026-12-09; dipadatkan 45 -> 43 dtk sesuai
// rentang 42-44, CTA persis di beat terakhir).
// Narasi Rehan final 43,000 dtk (public/narasi-keranjang-nyangkut.mp3,
// -16,53 LUFS, SFX halus tercampur). WORDS di-retime dari word-timestamp
// ucapan asli per segmen (tempo 0,95-1,10, tanpa paksa >1,1); laporan:
// ~/workspace/suara-referensi/rehan-keranjang-laporan.md.
// Aksi kunci mendarat di kata: "tali" 12,16 (point lf95=12,17),
// "terlepas" 25,55 (lepas lf135=25,5), "jalan" 27,89 (push lf28=27,93),
// tali masuk bin 34,17-34,77 pada "tempat sampah" 33,79-34,78.
export const FPS = 30;
export const OLD_TOTAL = 1290;
export const WORDS: [string, number, number][] = [
  ["Keranjangnya", 0.0, 0.6], ["nyangkut,", 0.6, 1.24], ["pintu", 1.51, 1.84], ["tokonya", 1.84, 2.15],
  ["terhalang!", 2.15, 3.02], ["Arza", 3.15, 3.69], ["mendorong", 3.69, 4.42], ["sekuat", 4.42, 4.84],
  ["tenaga,", 4.84, 5.25], ["tapi", 5.67, 6.23], ["keranjangnya", 6.23, 6.98], ["tidak", 6.98, 7.19],
  ["bergerak", 7.19, 7.88], ["sama", 7.88, 8.07], ["sekali.", 8.07, 8.78], ["Dira", 9.15, 9.49],
  ["berjongkok", 9.49, 10.2], ["dan", 10.2, 10.5], ["menemukan", 10.5, 11.04], ["penyebabnya:", 11.04, 11.8],
  ["tali", 12.16, 12.73], ["plastik", 12.73, 13.13], ["besar", 13.13, 13.53], ["melilit", 13.53, 14.24],
  ["rodanya.", 14.24, 14.95], ["Amira", 15.15, 15.58], ["menahan", 15.58, 16.09], ["keranjangnya", 16.09, 16.7],
  ["kuat-kuat,", 16.7, 17.58], ["Arza", 17.58, 18.47], ["mengangkat", 18.47, 19.02], ["rodanya", 19.02, 19.45],
  ["pelan-pelan", 19.45, 20.34], ["ke", 20.34, 20.45], ["atas.", 20.45, 21.03], ["Dira", 21.15, 21.5],
  ["menarik", 21.5, 21.92], ["talinya", 21.92, 22.25], ["keluar", 22.25, 22.69], ["sedikit", 22.69, 23.55],
  ["demi", 23.55, 23.84], ["sedikit.", 23.84, 24.4], ["Akhirnya", 24.67, 25.55], ["terlepas", 25.55, 26.15],
  ["juga!", 26.15, 26.85], ["Keranjangnya", 27.15, 27.89], ["jalan", 27.89, 28.29], ["lagi,", 28.29, 28.77],
  ["pintu", 29.17, 29.63], ["tokonya", 29.63, 30.14], ["terbuka", 30.14, 30.94], ["lebar.", 30.94, 31.65],
  ["Dira", 32.15, 32.59], ["membuang", 32.59, 33.12], ["talinya", 33.12, 33.6], ["ke", 33.6, 33.79],
  ["tempat", 33.79, 34.13], ["sampah", 34.13, 34.78], ["supaya", 34.78, 35.37], ["tidak", 35.37, 35.64],
  ["terulang.", 35.64, 36.49], ["Dorong", 37.05, 37.45], ["paksa", 37.45, 37.86], ["kalah", 37.86, 38.37],
  ["oleh", 38.37, 38.65], ["cari", 38.65, 39.27], ["penyebabnya.", 39.27, 39.99], ["Jangan", 40.05, 40.34],
  ["lupa", 40.34, 40.61], ["like,", 40.61, 41.01], ["subscribe,", 41.29, 41.87], ["dan", 41.87, 42.25],
  ["komen", 42.25, 42.54], ["ya.", 42.54, 42.97],
];
export const CAPS: [number, number][] = [
  [0, 0], [1, 2], [3, 4], [5, 6], [7, 9], [10, 11], [12, 13], [14, 15],
  [16, 17], [18, 18], [19, 20], [21, 22], [23, 24], [25, 26], [27, 27],
  [28, 29], [30, 31], [32, 33], [34, 36], [37, 38], [39, 40], [41, 42],
  [43, 44], [45, 46], [47, 49], [50, 52], [53, 55], [56, 57], [58, 59],
  [60, 61], [62, 64], [65, 66], [67, 69], [70, 71], [72, 73],
];
export const SHOT_START: Record<string, number> = {nyangkut: 0, dorong: 90, tali: 270, angkat: 450, lepas: 630, jalan: 810, buang: 960, payoff: 1110, cta: 1200};
export const SHOT_REAL: Record<string, number> = {nyangkut: 0.0, dorong: 3.0, tali: 9.0, angkat: 15.0, lepas: 21.0, jalan: 27.0, buang: 32.0, payoff: 37.0, cta: 40.0};
export const END_REAL = 43.0;
export const VOICE_END = 43.0;
export const WARP: [number, number][] = [[0, 0], [43.0, 43.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
