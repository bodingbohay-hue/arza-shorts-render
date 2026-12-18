// TIMELINE: "Terjebak di Pintu Putar!" - 38 dtk, 1140 frame,
// 8 beat (hook 0-4,5, muter 4,5-9,5, ikut 9,5-14,5, pelan
// 14,5-19,5, irama 19,5-24,5, keluar 24,5-29,5, payoff
// 29,5-34, cta 34-38). WORDS = timing RENCANA per beat (narasi
// Rehan seg1..8 BELUM ada saat render video track; AUDIO.voice
// null di set.tsx). Segmen rencana mulai
// 0,12/4,80/9,80/14,80/19,80/24,80/29,80/34,55 — jeda caption
// kosong maks 1,95 dtk (gate 21, <=2,0). Sesudah seg1..8.mp3
// ada di ~/workspace/suara-referensi/rehan-pintu-putar-seg/:
// jalankan audio-stitch.py (mux ke episode-pintu-putar.mp4) dan
// bila batas ucapan asli bergeser jauh dari rencana, retime
// WORDS di sini lalu render ulang.
export const FPS = 30;
export const OLD_TOTAL = 1140;
export const WORDS: [string, number, number][] = [
  ["Terjebak", 0.12, 0.85], ["di", 0.85, 1.30], ["pintu", 1.30, 2.05], ["putar!", 2.05, 2.90],
  ["Muter", 4.80, 5.55], ["terus,", 5.55, 6.30], ["kelewatan", 6.30, 7.15], ["lagi!", 7.15, 7.90],
  ["Goldman", 9.80, 10.55], ["ikut", 10.55, 11.15], ["muter", 11.15, 11.80], ["di", 11.80, 12.25], ["sebelah!", 12.25, 13.05],
  ["Dorong", 14.80, 15.85], ["pelan-pelan", 15.85, 17.10], ["aja!", 17.10, 17.95],
  ["Ikuti", 19.80, 20.55], ["putarannya,", 20.55, 21.55], ["celahnya", 21.55, 22.35], ["dekat!", 22.35, 23.15],
  ["Keluar", 24.80, 25.55], ["juga,", 25.55, 26.15], ["akhirnya", 26.15, 27.05], ["bebas!", 27.05, 27.85],
  ["Pelan-pelan,", 29.80, 31.00], ["baru", 31.00, 31.75], ["keluar!", 31.75, 32.65],
  ["Jangan", 34.55, 35.10], ["lupa", 35.10, 35.50], ["like,", 35.50, 35.90], ["subscribe,", 35.90, 36.75], ["dan", 36.75, 37.05], ["komen", 37.05, 37.50], ["ya.", 37.50, 37.98],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11],
  [12, 12], [13, 14], [15, 15], [16, 17], [18, 19], [20, 21],
  [22, 23], [24, 25], [26, 26], [27, 28], [29, 30], [31, 33],
];
export const SHOT_START: Record<string, number> = {hook: 0, muter: 135, ikut: 285, pelan: 435, irama: 585, keluar: 735, payoff: 885, cta: 1020};
export const SHOT_REAL: Record<string, number> = {hook: 0, muter: 4.5, ikut: 9.5, pelan: 14.5, irama: 19.5, keluar: 24.5, payoff: 29.5, cta: 34};
export const END_REAL = 38.0;
export const VOICE_END = 38.0;
export const WARP: [number, number][] = [[0, 0], [38.0, 38.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
