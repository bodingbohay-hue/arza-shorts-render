// TIMELINE PROOF: "Bulannya Nyangkut di Pohon!" - 36 dtk,
// 1080 frame, 8 beat (hook 0-4, tarik 4-9, tangga 9-14,
// sapu 14-19, jatuh 19-24, twist 24-29, payoff 29-33, cta 33-36).
// WORDS 34 kata = timing ASLI Rehan (silencedetect seg1..8,
// AUDIO.voice null di set.tsx). Segmen rencana mulai
// 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,65 seperti ep25;
// retime dari batas ucapan asli setelah seg1..8.mp3 ada
// (~/workspace/suara-referensi/rehan-bulan-nyangkut-seg/).
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Bulannya", 0.12, 0.77], ["nyangkut", 0.77, 1.41], ["di", 1.41, 1.58], ["pohon!", 1.58, 1.98],
  ["Ditarik", 4.35, 5.09], ["Arza,", 5.09, 5.52],
  ["cuma", 5.73, 6.21], ["goyang!", 6.21, 6.92],
  ["Dira", 9.35, 9.82], ["manjat", 9.82, 10.53], ["tangga,", 10.53, 11.24], ["menggapai!", 11.24, 12.30],
  ["Amira", 14.35, 14.84], ["dorong", 14.84, 15.44], ["pakai", 15.44, 15.93], ["sapu!", 15.93, 16.33],
  ["Eh,", 19.35, 19.68],
  ["bulannya", 19.92, 20.53], ["jatuh", 20.53, 20.90], ["melayang!", 20.90, 21.51],
  ["Ternyata", 24.35, 25.28], ["balon", 25.28, 25.86], ["dekorasi", 25.86, 26.79], ["toko!", 26.79, 27.25],
  ["Meletus", 29.35, 30.01], ["jadi", 30.01, 30.39], ["confetti!", 30.39, 31.14],
  ["Jangan", 32.45, 33.07], ["lupa", 33.07, 33.48], ["like,", 33.48, 33.89], ["subscribe,", 33.89, 34.82], ["dan", 34.82, 35.13], ["komen", 35.13, 35.64], ["ya.", 35.64, 35.85],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13],
  [14, 15], [16, 17], [18, 19], [20, 21], [22, 23], [24, 25],
  [26, 26], [27, 28], [29, 30], [31, 32], [33, 33],
];
export const SHOT_START: Record<string, number> = {hook: 0, tarik: 120, tangga: 270, sapu: 420, jatuh: 570, twist: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, tarik: 4, tangga: 9, sapu: 14, jatuh: 19, twist: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
