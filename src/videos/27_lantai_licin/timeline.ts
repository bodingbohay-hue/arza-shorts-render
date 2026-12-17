// TIMELINE: "Lantainya Licin, Arza Meluncur Terus!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, rem 4-9, rak 9-14, balik 14-19,
// twist 19-24, berhenti 24-29, payoff 29-33, cta 33-36).
// WORDS 39 kata = timing RENCANA segmen Rehan (mulai segmen
// 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,55 pola ep25/26).
// Narasi Rehan menyusul dari parent (website ElevenLabs);
// retime WORDS dari batas ucapan asli bila render ulang, atau
// mux audio-stitch.py ke video track apa adanya.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Lantainya", 0.12, 0.82], ["licin,", 0.82, 1.32],
  ["Arza", 1.32, 1.72], ["meluncur", 1.72, 2.32], ["terus!", 2.32, 2.82],
  ["Direm", 4.35, 4.90], ["pakai", 4.90, 5.35], ["kaki,", 5.35, 5.85],
  ["malah", 6.05, 6.50], ["makin", 6.50, 6.95], ["selip!", 6.95, 7.50],
  ["Pegangan", 9.35, 10.05], ["rak,", 10.05, 10.45],
  ["raknya", 10.65, 11.20], ["ikut", 11.20, 11.60], ["goyang!", 11.60, 12.20],
  ["Eh,", 14.35, 14.70], ["meluncur", 14.90, 15.55],
  ["balik", 15.55, 16.00], ["lagi!", 16.00, 16.50],
  ["Dihampar", 19.35, 20.05], ["keset...", 20.05, 20.75],
  ["mulai", 21.05, 21.55], ["ngerem!", 21.55, 22.15],
  ["Berhenti", 24.35, 25.05], ["juga", 25.05, 25.45], ["akhirnya!", 25.45, 26.15],
  ["Lantai", 29.35, 29.90], ["licin,", 29.90, 30.35],
  ["jalurnya", 30.55, 31.15], ["yang", 31.15, 31.50], ["diganti!", 31.50, 32.10],
  ["Jangan", 32.55, 33.12], ["lupa", 33.12, 33.50], ["like,", 33.50, 33.88],
  ["subscribe,", 33.88, 34.78], ["dan", 34.78, 35.08],
  ["komen", 35.08, 35.55], ["ya.", 35.55, 35.82],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 4], [5, 7], [8, 10], [11, 12], [13, 15],
  [16, 17], [18, 19], [20, 21], [22, 23], [24, 26],
  [27, 28], [29, 31], [32, 33], [34, 35], [36, 38],
];
export const SHOT_START: Record<string, number> = {hook: 0, rem: 120, rak: 270, balik: 420, twist: 570, berhenti: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, rem: 4, rak: 9, balik: 14, twist: 19, berhenti: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
