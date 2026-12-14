// TIMELINE PROOF: "Adonannya Mengembang Jadi Raksasa!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, tumbuh 4-8, dorong 8-13, potong
// 13-18, twist 18-23, bagi 23-28, payoff 28-32, cta 32-36).
// WORDS 42 kata retime dari batas ucapan asli narasi Rehan 8 segmen
// (stitch tempo asli, mulai segmen digeser pola 20/21) + SFX sinkron
// di public/narasi-adonan-raksasa.mp3, 36,000 dtk, -17,55 LUFS.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Adonannya", 0.12, 1.075], ["mengembang...", 1.075, 2.453], ["makin", 2.453, 2.984], ["besar!", 2.984, 3.62],
  ["Mangkuknya", 4.35, 5.171], ["sudah", 5.171, 5.581], ["tidak", 5.581, 5.991], ["muat", 5.991, 6.32],
  ["lagi!", 6.32, 6.73], ["Mejanya", 8.55, 9.149], ["sampai", 9.149, 9.662], ["terdorong", 9.662, 10.431],
  ["adonan!", 10.431, 11.03], ["Dipotong", 13.35, 13.892], ["sedikit...", 13.892, 14.57], ["eh,", 14.98, 15.275],
  ["ikut", 15.275, 15.668], ["mengembang!", 15.668, 16.75], ["Ternyata", 18.0, 18.875], ["raginya", 18.875, 19.641],
  ["dobel!", 19.641, 20.298], ["Ditekan", 20.298, 21.064], ["pelan,", 21.064, 21.72], ["berhentinya...", 21.97, 22.94],
  ["Dibagi-bagi", 23.55, 24.547], ["jadi", 24.547, 24.91], ["roti", 24.91, 25.273], ["kecil", 25.273, 25.726],
  ["semua!", 25.726, 26.27], ["Satu", 28.05, 28.463], ["adonan", 28.463, 29.083], ["raksasa,", 29.083, 29.91],
  ["rotinya", 29.91, 30.633], ["jadi", 30.633, 31.047], ["banyak!", 31.047, 31.77], ["Jangan", 32.3, 32.845],
  ["lupa", 32.845, 33.208], ["like,", 33.208, 33.662], ["subscribe,", 33.662, 34.571], ["dan", 34.571, 34.843],
  ["komen", 34.843, 35.297], ["ya.", 35.297, 35.57],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19], [20, 21],
  [22, 23], [24, 25], [26, 27], [28, 29], [30, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 41],
];
export const SHOT_START: Record<string, number> = {hook: 0, tumbuh: 120, dorong: 240, potong: 390, twist: 540, bagi: 690, payoff: 840, cta: 960};
export const SHOT_REAL: Record<string, number> = {hook: 0, tumbuh: 4, dorong: 8, potong: 13, twist: 18, bagi: 23, payoff: 28, cta: 32};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
