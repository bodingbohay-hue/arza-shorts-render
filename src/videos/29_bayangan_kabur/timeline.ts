// TIMELINE: "Bayangan Arza Kabur Sendiri!" - 36 dtk, 1080
// frame, 8 beat (hook 0-4, kejar 4-9, ngumpet 9-14, tangkap
// 14-19, twist 19-24, balik 24-29, payoff 29-33, cta 33-36).
// WORDS 32 kata = timing RENCANA per beat (narasi Rehan seg1..8
// BELUM ada saat render video track; AUDIO.voice null di
// set.tsx). Segmen rencana mulai
// 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,45 pola ep28.
// Sesudah seg1..8.mp3 ada di
// ~/workspace/suara-referensi/rehan-bayangan-kabur-seg/: jalankan
// audio-stitch.py (mux ke episode-bayangan-kabur.mp4) dan bila
// batas ucapan asli bergeser jauh dari rencana, retime WORDS di
// sini lalu render ulang.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Bayanganku", 0.12, 0.92], ["kabur", 0.92, 1.42], ["sendiri!", 1.42, 2.02],
  ["Dikejar,", 4.35, 5.02], ["dia", 5.02, 5.42], ["lompat", 5.42, 6.02], ["pagar!", 6.02, 6.72],
  ["Ngumpet", 9.35, 10.02], ["di", 10.02, 10.32], ["bayangan", 10.32, 11.02], ["pohon!", 11.02, 11.72],
  ["Ditangkap,", 14.35, 15.12], ["malah", 15.12, 15.62], ["pindah!", 15.62, 16.32],
  ["Berdiri", 19.35, 20.02], ["di", 20.02, 20.32], ["bawah", 20.32, 20.82], ["matahari...", 20.82, 21.82],
  ["Balik", 24.35, 24.88], ["lagi", 24.88, 25.32], ["bayanganku!", 25.32, 26.22],
  ["Bayangan", 29.35, 30.02], ["nurut,", 30.02, 30.52], ["ikut", 30.52, 30.92], ["nari!", 30.92, 31.52],
  ["Jangan", 32.45, 33.07], ["lupa", 33.07, 33.48], ["like,", 33.48, 33.89], ["subscribe,", 33.89, 34.82], ["dan", 34.82, 35.13], ["komen", 35.13, 35.64], ["ya.", 35.64, 35.85],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 2], [3, 4], [5, 6], [7, 8], [9, 10], [11, 12],
  [13, 13], [14, 15], [16, 17], [18, 19], [20, 20], [21, 22],
  [23, 24], [25, 26], [27, 28], [29, 31],
];
export const SHOT_START: Record<string, number> = {hook: 0, kejar: 120, ngumpet: 270, tangkap: 420, twist: 570, balik: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, kejar: 4, ngumpet: 9, tangkap: 14, twist: 19, balik: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
