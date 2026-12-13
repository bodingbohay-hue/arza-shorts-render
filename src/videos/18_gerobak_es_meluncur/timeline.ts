// TIMELINE: "Gerobak Esnya Meluncur Sendiri, Kejar!" - 40 dtk, 9 beat,
// 30fps (naskah final 2026-12-13, verbatim, tidak diubah).
// FINAL: WORDS 63 kata retime dari batas ucapan Rehan asli
// (silencedetect seg1-9), proporsional karakter per segmen.
// Tempo seg6 1,05x, seg8 1,25x, seg9 0,92x; sisanya 1,0x.
export const FPS = 30;
export const OLD_TOTAL = 1200;
export const WORDS: [string, number, number][] = [
  ["Gerobak", 0.15, 0.796], ["esnya", 0.796, 1.257], ["kabur", 1.257, 1.718], ["sendiri!", 1.718, 2.456],
  ["Arza", 3.15, 3.483], ["dan", 3.483, 3.733], ["Dira", 3.733, 4.066], ["langsung", 4.066, 4.731],
  ["mengejarnya", 4.731, 5.647], ["menuruni", 5.647, 6.313], ["jalan!", 6.313, 6.812], ["Esnya", 8.15, 8.603],
  ["berjatuhan", 8.603, 9.508], ["satu", 9.508, 9.87], ["per", 9.87, 10.141], ["satu", 10.141, 10.503],
  ["di", 10.503, 10.684], ["belakang!", 10.684, 11.499], ["Dira", 13.15, 13.511], ["menarik", 13.511, 14.143],
  ["remnya,", 14.143, 14.775], ["tapi", 14.775, 15.136], ["gerobaknya", 15.136, 16.038], ["tetap", 16.038, 16.49],
  ["meluncur!", 16.49, 17.302], ["Awas!", 18.15, 18.609], ["Gerobaknya", 18.609, 19.527], ["belok", 19.527, 19.986],
  ["ke", 19.986, 20.17], ["arah", 20.17, 20.537], ["pasar!", 20.537, 21.088], ["Eh,", 22.9, 23.151],
  ["gerobaknya", 23.151, 23.986], ["melambat...", 23.986, 24.905], ["lalu", 24.905, 25.239], ["berhenti", 25.239, 25.907],
  ["sendiri!", 25.907, 26.575], ["Ternyata", 27.15, 27.825], ["berhenti", 27.825, 28.499], ["tepat", 28.499, 28.921],
  ["di", 28.921, 29.09], ["depan", 29.09, 29.512], ["antrean", 29.512, 30.102], ["anak", 30.102, 30.439],
  ["yang", 30.439, 30.777], ["kepanasan!", 30.777, 31.62], ["Kadang", 31.9, 32.299], ["yang", 32.299, 32.565],
  ["kabur", 32.565, 32.898], ["justru", 32.898, 33.297], ["berhenti", 33.297, 33.83], ["di", 33.83, 33.963],
  ["tempat", 33.963, 34.362], ["yang", 34.362, 34.628], ["paling", 34.628, 35.027], ["membutuhkan.", 35.027, 35.826],
  ["Jangan", 36.15, 36.736], ["lupa", 36.736, 37.127], ["like,", 37.127, 37.616], ["subscribe,", 37.616, 38.593],
  ["dan", 38.593, 38.886], ["komen", 38.886, 39.375], ["ya.", 39.375, 39.668],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 6], [7, 8], [9, 10], [11, 13],
  [14, 15], [16, 17], [18, 20], [21, 22], [23, 24], [25, 27],
  [28, 30], [31, 33], [34, 36], [37, 39], [40, 42], [43, 45],
  [46, 48], [49, 51], [52, 53], [54, 55], [56, 58], [59, 60],
  [61, 62],
];
export const SHOT_START: Record<string, number> = { hook: 0, kejar: 90, es: 240, rem: 390, pasar: 540, berhenti: 690, payoff: 810, moral: 960, cta: 1080 };
export const SHOT_REAL: Record<string, number> = { hook: 0, kejar: 3, es: 8, rem: 13, pasar: 18, berhenti: 23, payoff: 27, moral: 32, cta: 36 };
export const END_REAL = 40.0;
export const VOICE_END = 40.0;
export const WARP: [number, number][] = [[0, 0], [40.0, 40.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
