// TIMELINE PROOF: "Satu Kaleng Jatuh, Semua Ikut Roboh!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, senggol 4-8, lorong 8-14,
// tangkap 14-19, twist 19-24, susun 24-29, payoff 29-33, cta 33-36).
// WORDS 45 kata retime dari batas ucapan asli narasi Rehan 8 segmen
// (stitch tempo asli, mulai segmen digeser pola 20/21/22) + SFX kaleng
// domino sinkron di public/narasi-kaleng-domino.mp3, 36,000 dtk, -17,57 LUFS.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Satu", 0.12, 0.404], ["kaleng", 0.404, 0.829], ["jatuh...", 0.829, 1.184], ["semua", 1.337, 2.221],
  ["ikut", 2.221, 2.927], ["roboh!", 2.927, 3.811], ["Kesenggol", 4.35, 5.239], ["sedikit,", 5.239, 5.93],
  ["langsung", 5.93, 6.721], ["berantai!", 6.721, 7.511], ["Robohannya", 9.0, 9.934], ["jalan", 9.934, 10.401],
  ["terus", 10.401, 10.868], ["sepanjang", 10.868, 11.708], ["toko!", 11.708, 12.082], ["Ditangkap", 14.35, 15.258],
  ["satu...", 15.258, 15.661], ["yang", 15.661, 16.064], ["lain", 16.064, 16.468], ["tetap", 16.468, 16.972],
  ["jalan!", 16.972, 17.476], ["Eh,", 19.35, 19.559], ["berhenti!", 19.559, 20.395], ["Bersandar", 20.6, 21.412],
  ["di", 21.412, 21.593], ["kaleng", 21.593, 22.134], ["raksasa!", 22.134, 22.766], ["Disusun", 24.35, 25.002],
  ["ulang", 25.002, 25.467], ["jadi", 25.467, 25.839], ["piramida", 25.839, 26.584], ["rapi!", 26.584, 26.956],
  ["Roboh", 28.95, 29.473], ["berantai,", 29.473, 30.308], ["jadinya", 30.308, 31.04], ["malah", 31.04, 31.562],
  ["lebih", 31.562, 32.085], ["rapi!", 32.085, 32.503], ["Jangan", 32.65, 33.253], ["lupa", 33.253, 33.655],
  ["like,", 33.655, 34.058], ["subscribe,", 34.058, 34.963], ["dan", 34.963, 35.264], ["komen", 35.264, 35.767],
  ["ya.", 35.767, 35.968],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 14],
  [15, 16], [17, 18], [19, 20], [21, 22], [23, 24], [25, 26], [27, 28],
  [29, 30], [31, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 41],
  [42, 43], [44, 44],
];
export const SHOT_START: Record<string, number> = {hook: 0, senggol: 120, lorong: 240, tangkap: 420, twist: 570, susun: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, senggol: 4, lorong: 8, tangkap: 14, twist: 19, susun: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
