// TIMELINE PROOF: "Magnetnya Menarik Semua Benda Besi!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, tarik 4-9, kacamata 9-14,
// troli 14-19, twist 19-24, susun 24-29, payoff 29-33, cta 33-36).
// WORDS 43 kata retime dari batas ucapan asli segmen Rehan
// (silencedetect, jeda seg5 kayu.../eh + seg6/7/8), stitch tempo
// asli mulai 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,65 + SFX
// magnet sinkron di public/narasi-magnet-raksasa.mp3, 36,000 dtk,
// -17,4 LUFS.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Magnetnya", 0.12, 0.89], ["menarik", 0.89, 1.49], ["semua", 1.49, 1.92], ["benda", 1.92, 2.34], ["besi!", 2.34, 2.77],
  ["Yang", 4.35, 4.73], ["di", 4.73, 4.91], ["meja", 4.91, 5.29], ["ikut", 5.29, 5.66], ["meluncur", 5.66, 6.42], ["semua!", 6.42, 6.98],
  ["Kacamata", 9.35, 10.06], ["Goldman", 10.06, 10.69], ["pun", 10.69, 10.96], ["ikut", 10.96, 11.31], ["nempel!", 11.31, 11.94],
  ["Trolinya", 14.35, 15.00], ["sampai", 15.00, 15.49], ["jalan", 15.49, 15.90], ["sendiri!", 15.90, 16.55],
  ["Diselipkan", 19.35, 20.28], ["kayu...", 20.28, 20.93], ["eh,", 21.22, 21.48], ["lepas", 21.48, 21.91], ["semua!", 22.12, 22.92],
  ["Disusun", 24.35, 25.46], ["di", 25.46, 25.77], ["kayu,", 25.77, 26.56], ["jadi", 26.70, 26.92], ["rapi", 26.92, 27.13], ["semua!", 27.13, 27.46],
  ["Magnet", 29.35, 29.99], ["kuat,", 29.99, 30.53], ["kotaknya", 30.67, 31.46], ["harus", 31.46, 31.95], ["kayu!", 31.95, 32.44],
  ["Jangan", 32.65, 33.14], ["lupa", 33.14, 33.46], ["like,", 33.46, 33.87], ["subscribe,", 34.00, 34.88], ["dan", 34.88, 35.14], ["komen", 35.14, 35.58], ["ya.", 35.58, 35.84],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 4], [5, 6], [7, 8], [9, 10], [11, 12], [13, 14],
  [15, 15], [16, 17], [18, 19], [20, 21], [22, 23], [24, 24], [25, 26],
  [27, 28], [29, 30], [31, 32], [33, 34], [35, 35], [36, 37], [38, 39],
  [40, 41], [42, 42],
];
export const SHOT_START: Record<string, number> = {hook: 0, tarik: 120, kacamata: 270, troli: 420, twist: 570, susun: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, tarik: 4, kacamata: 9, troli: 14, twist: 19, susun: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
