// TIMELINE: "Bola-Bolanya Kabur Semua!" - 32 dtk, 8 beat x 4 dtk,
// 30fps = 960 frame. FINAL: WORDS 43 kata retime dari batas ucapan
// asli narasi Rehan 8 segmen (mulai beat+0,12, tempo asli 1,0x).
export const FPS = 30;
export const OLD_TOTAL = 960;
export const WORDS: [string, number, number][] = [
  ["Kotak", 0.120, 0.551], ["bolanya", 0.551, 1.155], ["tumpah", 1.155, 1.672], ["semua!", 1.672, 2.189],
  ["Bola-bolanya", 4.120, 5.152], ["kabur", 5.152, 5.581], ["ke", 5.581, 5.753], ["mana-mana!", 5.753, 6.613],
  ["Goldman", 8.120, 8.726], ["menangkap", 8.726, 9.505], ["satu,", 9.505, 9.937], ["Arza", 9.937, 10.283],
  ["mengejar", 10.283, 10.976], ["sisanya!", 10.976, 11.668], ["Aduh,", 12.120, 12.682], ["topi", 12.682, 13.132],
  ["Goldman", 13.132, 13.920], ["kena", 13.920, 14.370], ["bola!", 14.370, 14.932], ["Arza", 16.120, 16.568],
  ["melompat...", 16.568, 17.799], ["dapat!", 17.799, 18.470], ["Eh,", 20.120, 20.368], ["bola", 20.368, 20.699],
  ["terakhir", 20.699, 21.360], ["berhenti", 21.360, 22.022], ["di", 22.022, 22.187], ["kaki", 22.187, 22.518],
  ["adik", 22.518, 22.849], ["kecil!", 22.849, 23.345], ["Ternyata", 24.120, 24.950], ["dia", 24.950, 25.261],
  ["cuma", 25.261, 25.676], ["mau", 25.676, 25.987], ["ikut", 25.987, 26.401], ["main.", 26.401, 26.920],
  ["Jangan", 28.120, 28.654], ["lupa", 28.654, 29.011], ["like,", 29.011, 29.456], ["subscribe,", 29.456, 30.346],
  ["dan", 30.346, 30.614], ["komen", 30.614, 31.059], ["ya.", 31.059, 31.326],
];
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 18], [19, 21], [22, 23], [24, 25], [26, 27], [28, 29], [30, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 42]];
export const SHOT_START: Record<string, number> = { hook: 0, kejar: 120, pantul: 240, topi: 360, tangkap: 480, twist: 600, payoff: 720, cta: 840 };
export const SHOT_REAL: Record<string, number> = { hook: 0, kejar: 4, pantul: 8, topi: 12, tangkap: 16, twist: 20, payoff: 24, cta: 28 };
export const END_REAL = 32.0;
export const VOICE_END = 32.0;
export const WARP: [number, number][] = [[0, 0], [32.0, 32.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
