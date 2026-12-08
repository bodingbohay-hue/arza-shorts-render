// TIMELINE (story): episode A "Arza dan Es Krim Bertiga" - 9 beats, 50.0s, 30fps.
// Narration: Rehan final stitch ~/workspace/suara-referensi/rehan-episode-a-final.mp3
// (50.00s, -16.49 LUFS). WORDS from faster-whisper small (id), spelling normalised to
// the script, then RETIMED phrase-by-phrase onto silencedetect (-45dB) speech windows
// (ground truth) so captions appear/disappear with the voice - raw Whisper ran up to
// 0.85s early at phrase ends. SHOT_START/SHOT_REAL on the production beat grid
// (0/6/11/16/22/27/33/39/45s), identity warp, captions use real time.
export const FPS = 30;
export const OLD_TOTAL = 1500;
export const WORDS: [string, number, number][] = [
  ["Arza", 0.00, 0.52], ["mau", 0.52, 0.82], ["es", 0.82, 1.27], ["krim,", 1.27, 1.69], ["tapi", 2.19, 2.92], ["kurang", 2.92, 3.46], ["lima", 3.46, 3.75], ["ratus!", 3.75, 4.03],
  ["Eh,", 6.06, 6.53], ["ada", 6.82, 7.09], ["Dira", 7.09, 7.32], ["dan", 7.32, 7.52], ["Amira!", 7.52, 7.94], ["\"Kenapa,", 8.24, 8.95], ["Arza?\"", 8.95, 9.35], ["\"Aku", 11.04, 11.65],
  ["kurang", 11.65, 12.07], ["lima", 12.07, 12.41], ["ratus,\"", 12.41, 12.76], ["kata", 13.16, 13.63], ["Arza.", 13.63, 14.20], ["Dira", 16.04, 16.53], ["tersenyum.", 16.53, 17.18], ["\"Aku", 17.48, 18.26],
  ["punya", 18.26, 18.60], ["lima", 18.60, 18.91], ["ratus!\"", 18.91, 19.22], ["Amira", 22.06, 22.59], ["bersorak,", 22.59, 23.30], ["\"Kita", 23.30, 23.83], ["beli", 23.83, 24.07], ["es", 24.07, 24.34],
  ["krim", 24.34, 24.54], ["bertiga!\"", 24.54, 25.07], ["Goldman", 27.04, 27.50], ["tersenyum.", 27.50, 28.22], ["\"Mau", 28.52, 28.92], ["rasa", 28.92, 29.12], ["apa?\"", 29.12, 29.47], ["Arza", 33.04, 33.51],
  ["pilih", 33.51, 33.92], ["stroberi,", 33.92, 34.31], ["Dira", 34.52, 35.01], ["cokelat,", 35.01, 35.41], ["Amira", 35.61, 36.25], ["vanila!", 36.25, 36.87], ["Mereka", 39.07, 39.60], ["makan", 39.60, 39.91],
  ["bertiga.", 39.91, 40.71], ["Es", 41.21, 41.71], ["krimnya", 41.71, 42.17], ["enak", 42.17, 42.91], ["banget!", 42.91, 43.39], ["Berbagi", 45.02, 45.56], ["itu", 45.56, 45.83], ["menyenangkan,", 45.83, 46.75],
  ["ya!", 47.15, 47.53],
];
// --------------- CAPS (<=3 words each, word indices 0..56, from timeline.py) ---------------
export const CAPS: [number, number][] = [
  [0, 2], [3, 3], [4, 6], [7, 7],
  [8, 8], [9, 11], [12, 12], [13, 13], [14, 14],
  [15, 17], [18, 18], [19, 20],
  [21, 22], [23, 24], [25, 26],
  [27, 28], [29, 31], [32, 33],
  [34, 35], [36, 38],
  [39, 41], [42, 43], [44, 45],
  [46, 48], [49, 51], [52, 52],
  [53, 55], [56, 56],
];
// --------------- SHOTS (beat grid) ---------------
export const SHOT_START: Record<string, number> = {
  kurang: 0, datang: 180, ngaku: 330, koin: 480, bertiga: 660,
  goldman: 810, rasa: 990, makan: 1170, tos: 1350,
};
export const SHOT_REAL: Record<string, number> = {
  kurang: 0.0, datang: 6.0, ngaku: 11.0, koin: 16.0, bertiga: 22.0,
  goldman: 27.0, rasa: 33.0, makan: 39.0, tos: 45.0,
};
export const END_REAL = 50.0;
export const VOICE_END = 50.0;
// identity warp (voice timing == staging timing)
export const WARP: [number, number][] = [[0, 0], [50.0, 50.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
