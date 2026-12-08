// "Dodo dan Es Krim" — 10 s test, Bahasa Indonesia, target bocah.
// Narasi: Piper id_ID-news_tts-medium, atempo 1.16 -> 9.70 s. Word timings dari faster-whisper small (id).
// "lima ratus" dipecah dari whisper "500." (1.98-2.28); "Hmm!" dari whisper "Aamam" (7.18-7.68).
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [
  ['Dodo', 0.0, 0.34], ['mau', 0.34, 0.54], ['es', 0.54, 0.8], ['krim,', 0.8, 1.06],
  ['tapi', 1.4, 1.64], ['kurang', 1.64, 1.98], ['lima', 1.98, 2.13], ['ratus!', 2.13, 2.28],
  ['Dia', 2.9, 3.1], ['lihat', 3.1, 3.42], ['ke', 3.42, 3.56], ['bawah,', 3.56, 3.98],
  ['ada', 3.98, 4.18], ['koin!', 4.18, 4.62],
  ['Dodo', 4.82, 5.14], ['ambil', 5.14, 5.46], ['koinnya,', 5.46, 5.94], ['lari', 6.24, 6.48],
  ['ke', 6.48, 6.54], ['toko!', 6.54, 6.96],
  ['Hmm!', 7.18, 7.68], ['Es', 7.88, 8.12], ['krim', 8.12, 8.32], ['stroberi,', 8.32, 8.76],
  ['enak', 8.76, 9.3], ['banget!', 9.3, 9.52],
];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 7], [8, 10], [11, 13], [14, 16], [17, 19], [20, 22], [23, 25]];
export const SHOT_START: Record<string, number> = {mau: 0, koin: 84, lari: 141, enak: 213};
export const SHOT_REAL: Record<string, number> = {mau: 0, koin: 2.8, lari: 4.7, enak: 7.1};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 10.0;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
