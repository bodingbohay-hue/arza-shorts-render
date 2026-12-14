// TIMELINE FINAL: "Jungkat-Jungkitnya Nggak Mau Turun!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, karung 4-9, balik 9-14,
// goyang 14-19, twist 19-24, main 24-29, payoff 29-33, cta 33-36).
// WORDS 35 kata retime dari batas ucapan asli segmen Rehan
// (silencedetect/energi, jeda asli seg1/3/5/8), narasi+SFX jungkat-
// jungkit sinkron di public/narasi-jungkat-jungkit.mp3, 36,000 dtk,
// -17,0 LUFS. Mulai segmen 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,65.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Arza", 0.18, 0.59], ["terangkat,", 0.59, 1.21], ["nggak", 1.67, 1.89], ["bisa", 1.89, 2.32], ["turun!", 2.32, 2.75],
  ["Amira", 4.43, 4.86], ["tambah", 5.17, 5.54], ["karung", 5.54, 5.92], ["pasir!", 5.92, 6.29], ["Eh,", 9.41, 9.62],
  ["sekarang", 9.98, 10.5], ["Amira", 10.5, 11.01], ["yang", 11.01, 11.19], ["naik!", 11.19, 11.53], ["Papannya", 14.46, 15.21],
  ["goyang", 15.21, 15.72], ["terus!", 15.72, 16.22], ["Digeser", 19.42, 20.16], ["ke", 20.16, 20.4], ["tengah...", 20.4, 20.89],
  ["seimbang!", 21.29, 21.94], ["Sekarang", 24.46, 25.07], ["naik-turunnya", 25.3, 26.12], ["bergantian!", 26.12, 26.77], ["Seimbang", 29.42, 30.1],
  ["itu", 30.27, 30.69], ["soal", 30.69, 31.11], ["posisi!", 31.11, 31.74], ["Jangan", 32.71, 33.04], ["lupa", 33.04, 33.36],
  ["like,", 33.36, 33.69], ["subscribe,", 34.05, 34.68], ["dan", 34.93, 35.14], ["komen", 35.14, 35.57], ["ya.", 35.57, 35.79],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 4], [5, 6], [7, 8], [9, 10], [11, 12],
  [13, 13], [14, 15], [16, 16], [17, 18], [19, 19], [20, 20],
  [21, 21], [22, 23], [24, 25], [26, 27], [28, 29], [30, 31],
  [32, 33], [34, 34],
];
export const SHOT_START: Record<string, number> = {hook: 0, karung: 120, balik: 270, goyang: 420, twist: 570, main: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, karung: 4, balik: 9, goyang: 14, twist: 19, main: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
