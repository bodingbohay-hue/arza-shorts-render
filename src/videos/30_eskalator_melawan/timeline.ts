// TIMELINE: "Eskalatornya Melawan, Lari-lari Nggak Sampai!" -
// 38 dtk, 1140 frame, 8 beat (hook 0-4, kencang 4-10, dibantu
// 10-16, mundur 16-22, twist 22-27, santai 27-32, payoff
// 32-35, cta 35-38). WORDS = timing RENCANA per beat (narasi
// Rehan seg1..8 BELUM ada saat render video track; AUDIO.voice
// null di set.tsx). Segmen rencana mulai
// 0,12/4,35/10,35/16,35/22,35/27,35/32,35/34,90 pola ep28.
// Sesudah seg1..8.mp3 ada di
// ~/workspace/suara-referensi/rehan-eskalator-melawan-seg/:
// jalankan audio-stitch.py (mux ke episode-eskalator-melawan.mp4)
// dan bila batas ucapan asli bergeser jauh dari rencana, retime
// WORDS di sini lalu render ulang.
export const FPS = 30;
export const OLD_TOTAL = 1140;
export const WORDS: [string, number, number][] = [
  ["Lari-lari,", 0.12, 0.85], ["nggak", 0.85, 1.30], ["sampai-sampai!", 1.30, 2.15],
  ["Makin", 4.35, 4.85], ["kencang,", 4.85, 5.55], ["tetap", 5.55, 6.05], ["di", 6.05, 6.30], ["sini!", 6.30, 6.90],
  ["Diraih,", 10.35, 11.05], ["nggak", 11.05, 11.50], ["nyampe", 11.50, 12.05], ["juga!", 12.05, 12.65],
  ["Berhenti,", 16.35, 17.10], ["malah", 17.10, 17.60], ["turun", 17.60, 18.10], ["lagi!", 18.10, 18.70],
  ["Salah", 22.35, 22.90], ["eskalator,", 22.90, 23.85], ["yang", 23.85, 24.20], ["sebelah!", 24.20, 24.95],
  ["Berdiri", 27.35, 28.00], ["aja,", 28.00, 28.40], ["sampai", 28.40, 28.95], ["sendiri!", 28.95, 29.70],
  ["Yang", 32.35, 32.80], ["bener,", 32.80, 33.35], ["santai", 33.35, 33.90], ["pun", 33.90, 34.20], ["sampai!", 34.20, 34.85],
  ["Jangan", 34.90, 35.45], ["lupa", 35.45, 35.85], ["like,", 35.85, 36.25], ["subscribe,", 36.25, 37.10], ["dan", 37.10, 37.40], ["komen", 37.40, 37.85], ["ya.", 37.85, 38.00],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 2], [3, 4], [5, 7], [8, 9], [10, 11],
  [12, 13], [14, 15], [16, 17], [18, 19], [20, 21], [22, 23],
  [24, 25], [26, 28], [29, 30], [31, 32], [33, 35],
];
export const SHOT_START: Record<string, number> = {hook: 0, kencang: 120, dibantu: 300, mundur: 480, twist: 660, santai: 810, payoff: 960, cta: 1050};
export const SHOT_REAL: Record<string, number> = {hook: 0, kencang: 4, dibantu: 10, mundur: 16, twist: 22, santai: 27, payoff: 32, cta: 35};
export const END_REAL = 38.0;
export const VOICE_END = 38.0;
export const WARP: [number, number][] = [[0, 0], [38.0, 38.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
