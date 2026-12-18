// TIMELINE: "Kipasnya Meniup Semua!" - 36 dtk, 1080 frame,
// 8 beat x 4,5 dtk (hook/kertas/topi/tahan/twist/sejuk/
// payoff/cta). WORDS = timing RENCANA dari timeline-rencana
// hidden_files (narasi Rehan seg1..8 BELUM ada saat render
// video track; AUDIO.voice null di set.tsx). Segmen rencana
// mulai 0,12/4,65/9,15/13,65/18,15/22,65/27,15/31,80.
// Sesudah seg1..8.mp3 ada di
// ~/workspace/suara-referensi/rehan-kipas-meniup-seg/:
// jalankan audio-stitch.py (mux episode-kipas-meniup.mp4);
// bila batas ucapan asli bergeser jauh, retime WORDS lalu
// render ulang. Gate caption ref 21 di timeline ini.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Kipasnya", 0.12, 0.76], ["kencang,", 0.76, 1.41], ["semua", 1.41, 1.86], ["kertas", 1.86, 2.38], ["terbang!", 2.38, 3.02],
  ["Arza", 4.65, 5.05], ["lompat,", 5.05, 5.66], ["kertas", 5.66, 6.2], ["nempel", 6.2, 6.74], ["di", 6.74, 7.01], ["wajah!", 7.01, 7.55],
  ["Topi", 9.15, 9.57], ["biru", 9.57, 9.99], ["Arza", 9.99, 10.41], ["ikut", 10.41, 10.83], ["terbang", 10.83, 11.46], ["jauh!", 11.46, 11.95],
  ["Amira", 13.65, 14.14], ["menahan", 14.14, 14.77], ["kursi", 14.77, 15.26], ["yang", 15.26, 15.68], ["bergeser!", 15.68, 16.45],
  ["Amira", 18.15, 18.69], ["putar", 18.69, 19.23], ["kipas", 19.23, 19.77], ["ke", 19.77, 20.08], ["jendela!", 20.08, 20.85],
  ["Anginnya", 22.65, 23.35], ["keluar,", 23.35, 23.98], ["topi", 23.98, 24.4], ["turun", 24.4, 24.89], ["pelan!", 24.89, 25.45],
  ["Sekarang", 27.15, 27.79], ["sejuk,", 27.79, 28.3], ["semua", 28.3, 28.75], ["duduk", 28.75, 29.19], ["santai", 29.19, 29.7], ["lagi!", 29.7, 30.15],
  ["Jangan", 31.8, 32.38], ["lupa", 32.38, 32.81], ["like,", 32.81, 33.31], ["subscribe,", 33.31, 34.18], ["dan", 34.18, 34.54], ["komen", 34.54, 35.04], ["ya.", 35.04, 35.4],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 4], [5, 7], [8, 10], [11, 13], [14, 16], [17, 19], [20, 21],
  [22, 24], [25, 26], [27, 29], [30, 31], [32, 34], [35, 37], [38, 40],
  [41, 42], [43, 44],
];
export const SHOT_START: Record<string, number> = {hook: 0, kertas: 135, topi: 270, tahan: 405, twist: 540, sejuk: 675, payoff: 810, cta: 945};
export const SHOT_REAL: Record<string, number> = {hook: 0, kertas: 4.5, topi: 9, tahan: 13.5, twist: 18, sejuk: 22.5, payoff: 27, cta: 31.5};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
