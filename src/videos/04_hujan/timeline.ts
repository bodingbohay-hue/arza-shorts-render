// TIMELINE (story): episode C "Arza dan Hujan Deras" - 10 beats, 55.2s, 30fps.
// Narration: Rehan (ElevenLabs v4, website route, free), final stitch
// ~/workspace/suara-referensi/rehan-episode-c-final.mp3 (55.2s, -16 LUFS).
// Word timings: faster-whisper small (id) on the final mix; Whisper runs ~0.1-0.7s
// EARLY vs silencedetect ground truth - captions stay up through last word + 0.6s,
// so the early bias is harmless (same as v2). Ghost word "Terima kasih kerana
// menonton." at 54.16-54.32 is a Whisper hallucination - EXCLUDED.
// Spelling per script: "Cokelat" (not "Coklat"), "Tenang..." (not "Tenang!"),
// "teman!" (not "teman.").
// TIMELINE (story): episode C "Arza dan Hujan Deras" - 10 beats, 55.2s, 30fps.
export const WORDS: [string, number, number][] = [
  ['Arza,', 0.00, 0.58], ['Dira,', 0.96, 1.30], ['dan', 1.48, 1.56],
  ['Amira', 1.56, 2.04], ['main', 2.04, 2.34], ['bola.', 2.34, 2.74],
  ['Seru', 3.18, 3.62], ['banget!', 3.62, 4.08],
  ['Eh,', 5.82, 6.22], ['langitnya', 6.92, 7.32], ['gelap.', 7.32, 8.02],
  ['Hujan', 10.90, 11.34], ['deras!', 11.34, 11.74], ['Lari!', 12.16, 12.38],
  ['Mereka', 16.56, 17.40], ['bertiga', 17.40, 17.90], ['lari', 17.90, 18.66],
  ['ke', 18.66, 18.82], ['Toko', 18.82, 19.08], ['Goldman.', 19.08, 19.54],
  ['Masuk!', 22.60, 23.48], ['Masuk!', 23.76, 24.18],
  ['Cokelat', 28.26, 29.42], ['panas.', 29.42, 30.00], ['Buat', 30.16, 30.56],
  ['kalian', 30.56, 30.90], ['bertiga.', 30.90, 31.54],
  ['Mereka', 34.50, 35.48], ['nonton', 35.48, 35.84], ['hujan', 35.84, 36.48],
  ['dari', 36.48, 36.78], ['jendela.', 36.78, 37.38], ['Tenang...', 38.16, 39.26],
  ['Hujan', 41.26, 42.42], ['reda.', 42.42, 42.90], ['Mataharinya', 43.26, 43.96],
  ['muncul!', 43.96, 44.54],
  ['Wah,', 46.88, 47.50], ['pelangi!', 48.00, 48.66],
  ['Hujan', 50.28, 51.44], ['pun', 51.44, 51.66], ['bisa', 51.66, 51.96],
  ['jadi', 51.96, 52.26], ['seru.', 52.26, 52.70], ['Kalau', 53.10, 53.42],
  ['bareng', 53.42, 53.78], ['teman!', 53.78, 54.16],
];
// --------------- CAPS (<=3 words each, word indices 0..46) ---------------
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 7],
  [8, 10], [11, 12], [13, 13],
  [14, 16], [17, 19], [20, 21], [22, 23],
  [24, 26], [27, 29], [30, 32], [33, 34], [35, 36], [37, 38],
  [39, 41], [42, 43], [44, 46],
];
// --------------- SHOTS ---------------
export const SHOT_START: Record<string, number> = {
  bola: 0, gelap: 180, hujan: 330, toko: 510, masuk: 690,
  cokelat: 870, jendela: 1050, reda: 1260, pelangi: 1410, teman: 1530,
};
export const SHOT_REAL: Record<string, number> = {
  bola: 0.0, gelap: 6.0, hujan: 11.0, toko: 17.0, masuk: 23.0,
  cokelat: 29.0, jendela: 35.0, reda: 42.0, pelangi: 47.0, teman: 51.0,
};
export const END_REAL = 55.2, VOICE_END = 55.2, OLD_TOTAL = 1656;
// identity warp (voice timing == staging timing, proven by the 03_lineup timeline)
export const WARP: [number, number][] = [[0, 0], [55.2, 55.2]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
