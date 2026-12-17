// TIMELINE: "Kopernya Nggak Mau Tutup, Isinya Mental Semua!" -
// 36 dtk, 1080 frame, 8 beat (hook 0-4, tekan 4-9, mental 9-14,
// duduk 14-19, twist 19-24, terkunci 24-29, payoff 29-33,
// cta 33-36). WORDS 34 kata = timing RENCANA per beat (narasi
// Rehan seg1..8 BELUM ada saat render video track; AUDIO.voice
// null di set.tsx). Segmen rencana mulai
// 0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,45 pola ep26.
// Sesudah seg1..8.mp3 ada di
// ~/workspace/suara-referensi/rehan-koper-seg/: jalankan
// audio-stitch.py (mux ke episode-koper.mp4) dan bila batas
// ucapan asli bergeser jauh dari rencana, retime WORDS di sini
// lalu render ulang.
export const FPS = 30;
export const OLD_TOTAL = 1080;
export const WORDS: [string, number, number][] = [
  ["Kopernya", 0.12, 0.82], ["nggak", 0.82, 1.28], ["mau", 1.28, 1.62], ["tutup!", 1.62, 2.12],
  ["Ditekan", 4.35, 5.02], ["bertiga,", 5.02, 5.72], ["bajunya", 5.72, 6.38], ["menyembul!", 6.38, 7.28],
  ["Eh,", 9.35, 9.68], ["mental", 9.68, 10.28], ["semua!", 10.28, 10.92],
  ["Didudukin", 14.35, 15.12], ["lagi,", 15.12, 15.62], ["tetap", 15.62, 16.12], ["menganga!", 16.12, 16.92],
  ["Bantalnya", 19.35, 20.12], ["dikeluarin,", 20.12, 21.02], ["diikat", 21.02, 21.62], ["tali...", 21.62, 22.32],
  ["Tutup", 24.35, 24.88], ["juga", 24.88, 25.32], ["akhirnya!", 25.32, 26.12],
  ["Koper", 29.35, 29.88], ["penuh,", 29.88, 30.42], ["yang", 30.42, 30.82], ["besar", 30.82, 31.32], ["dipisah!", 31.32, 32.02],
  ["Jangan", 32.45, 33.07], ["lupa", 33.07, 33.48], ["like,", 33.48, 33.89], ["subscribe,", 33.89, 34.82], ["dan", 34.82, 35.13], ["komen", 35.13, 35.64], ["ya.", 35.64, 35.85],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 10], [11, 12], [13, 14],
  [15, 16], [17, 18], [19, 21], [22, 23], [24, 26], [27, 28],
  [29, 30], [31, 32], [33, 33],
];
export const SHOT_START: Record<string, number> = {hook: 0, tekan: 120, mental: 270, duduk: 420, twist: 570, terkunci: 720, payoff: 870, cta: 990};
export const SHOT_REAL: Record<string, number> = {hook: 0, tekan: 4, mental: 9, duduk: 14, twist: 19, terkunci: 24, payoff: 29, cta: 33};
export const END_REAL = 36.0;
export const VOICE_END = 36.0;
export const WARP: [number, number][] = [[0, 0], [36.0, 36.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
