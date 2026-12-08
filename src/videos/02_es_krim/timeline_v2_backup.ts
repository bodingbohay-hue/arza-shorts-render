// "Dodo dan Es Krim" v2 — 12.5 s, narasi Pocket TTS V5 dengan jeda (v5-pocket-jeda.wav, 12.16 s).
// Word timings dari faster-whisper small (id) pada v5-pocket-jeda.wav; ghost words Whisper ("indah.", "NINDA.") dibuang,
// "500" dipecah jadi "lima"/"ratus!", "Hmm!" mencakup hum beat 4a (8.34-9.62).
// Staging clock LAMA dipertahankan (OLD_TOTAL 300, shot 0/84/141/213) — WARP memetakan waktu nyata (suara)
// ke waktu staging lama supaya tiap shot mulai tepat saat beat narasi mulai. Framing TERKUNCI (takes.ts EWS push 0.8).
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [["Dodo", 0.0, 0.26], ["mau", 0.26, 0.48], ["es", 0.48, 0.7], ["krim,", 0.7, 0.92], ["tapi", 1.18, 1.86], ["kurang", 1.86, 2.22], ["lima", 2.22, 2.47], ["ratus!", 2.47, 2.72], ["Dia", 3.62, 3.9], ["lihat", 3.9, 4.22], ["ke", 4.22, 4.36], ["bawah,", 4.36, 4.78], ["ada", 4.78, 5.04], ["koin!", 5.04, 5.32], ["Dodo", 6.04, 6.24], ["ambil", 6.24, 6.58], ["koinnya,", 6.58, 7.0], ["lari", 7.0, 7.34], ["ke", 7.34, 7.42], ["toko!", 7.42, 7.56], ["Hmm!", 8.34, 9.62], ["Es", 9.96, 10.16], ["krim", 10.16, 10.4], ["stroberi,", 10.4, 10.92], ["enak", 10.92, 11.52], ["banget!", 11.52, 11.76]];
export const CAPS: [number, number][] = [[0, 2], [3, 3], [4, 6], [7, 7], [8, 10], [11, 11], [12, 13], [14, 16], [17, 19], [20, 20], [21, 23], [24, 25]];
export const SHOT_START: Record<string, number> = {mau: 0, koin: 84, lari: 141, enak: 213};
export const SHOT_REAL: Record<string, number> = {"mau": 0.0, "koin": 3.62, "lari": 6.04, "enak": 8.34};
export const WORDS_REAL = WORDS;
export const END_REAL = 12.5;
export const VOICE_END = 12.5;
export const WARP: [number, number][] = [[0, 0], [3.62, 2.8], [6.04, 4.7], [8.34, 7.1], [12.16, 10.0]];
const PTS: [number, number][] = [[0, 0], [3.62, 2.8], [6.04, 4.7], [8.34, 7.1], [12.16, 10.0]];
export const warp = (t: number) => {
  if (t <= 0) return 0;
  for (let i = 1; i < PTS.length; i++) {
    if (t <= PTS[i][0]) {
      const [t0, o0] = PTS[i - 1], [t1, o1] = PTS[i];
      return o0 + (o1 - o0) * (t - t0) / (t1 - t0);
    }
  }
  return 10.0;
};
