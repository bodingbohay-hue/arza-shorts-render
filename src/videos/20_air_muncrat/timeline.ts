// TIMELINE FINAL: "Airnya Muncrat, Lantai Toko Jadi Kolam!" - 38 dtk,
// 1140 frame. Narasi Rehan 8 segmen stitch beat 0-4/4-9/9-14/14-19/
// 19-24/24-28/28-33/33-38 (seg8 moral+CTA tempo 1,25x mulai 32,32
// supaya tidak terburu; CTA 35,4-37,85 sinkron wave). WORDS 46 kata
// retime dari batas ucapan asli, proporsional karakter per segmen.
export const FPS = 30;
export const OLD_TOTAL = 1140;
export const WORDS: [string, number, number][] = [
  ["Airnya", 0.145, 0.736], ["muncrat!", 0.736, 1.494], ["Lantainya", 1.494, 2.338], ["jadi", 2.338, 2.759],
  ["kolam!", 2.759, 3.349], ["Kerannya", 4.231, 4.922], ["ditutup,", 4.922, 5.612], ["airnya", 5.612, 6.149],
  ["tetap", 6.149, 6.609], ["muncrat!", 6.609, 7.299], ["Embernya", 9.184, 9.912], ["tumpah", 9.912, 10.479],
  ["semua!", 10.479, 11.045], ["Selangnya", 14.159, 14.867], ["berputar,", 14.867, 15.576], ["menyemprot", 15.576, 16.355],
  ["ke", 16.355, 16.567], ["mana-mana!", 16.567, 17.346], ["Ikuti", 19.191, 19.609], ["selangnya...", 19.609, 20.516],
  ["sumbernya", 20.516, 21.213], ["di", 21.213, 21.422], ["sana!", 21.422, 21.841], ["Ternyata", 24.203, 24.856],
  ["keran", 24.856, 25.292], ["utamanya", 25.292, 25.945], ["yang", 25.945, 26.308], ["terbuka!", 26.308, 26.962],
  ["Berhenti!", 28.177, 29.048], ["Lantainya", 29.048, 29.918], ["disapu,", 29.918, 30.615], ["embernya", 30.615, 31.398],
  ["rapi.", 31.398, 31.921], ["Kadang", 32.37, 32.795], ["yang", 32.795, 33.099], ["ditutup", 33.099, 33.584],
  ["bukan", 33.584, 33.949], ["sumber", 33.949, 34.374], ["masalahnya.", 34.374, 35.102], ["Jangan", 35.405, 35.802],
  ["lupa", 35.802, 36.086], ["like,", 36.086, 36.427], ["subscribe,", 36.427, 37.052], ["dan", 37.052, 37.279],
  ["komen", 37.279, 37.62], ["ya.", 37.62, 37.847],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 4], [5, 6], [7, 9], [10, 12], [13, 14], [15, 17], [18, 19], [20, 22], [23, 24], [25, 27], [28, 29], [30, 32], [33, 35], [36, 38], [39, 41], [42, 43], [44, 45],
];
export const SHOT_START: Record<string, number> = {hook: 0, keran: 135, ember: 300, kejar: 465, twist: 645, payoff: 780, cta: 915};
export const SHOT_REAL: Record<string, number> = {hook: 0, keran: 4.5, ember: 10, kejar: 15.5, twist: 21.5, payoff: 26, cta: 30.5};
export const END_REAL = 38.0;
export const VOICE_END = 38.0;
export const WARP: [number, number][] = [[0, 0], [38.0, 38.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
