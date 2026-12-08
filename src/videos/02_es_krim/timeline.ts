// "Dodo dan Es Krim" v2 — 15.9 s, narasi Rehan ElevenLabs v9-jeda-final (15.40 s, -15.95 LUFS).
// Menggantikan narasi V5-jeda Pocket TTS (user verdict "Bagus" 2026-12-07 ~16:34 WIB).
// Word timings dari faster-whisper small (id) pada v9; tidak ada ghost words Whisper kali ini.
// "500." dipecah jadi "lima"/"ratus!". Staging clock LAMA dipertahankan (OLD_TOTAL 300, shot 0/84/141/213) —
// WARP memetakan waktu nyata (suara Rehan) ke waktu staging lama supaya tiap shot mulai tepat saat beat narasi mulai.
// Framing TERKUNCI (takes.ts EWS push 0.8). Cone es krim mengikuti tangan (charPts) — set.tsx.
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [["Dodo", 0.0, 0.38], ["mau", 0.38, 0.62], ["es", 0.62, 1.0], ["krim,", 1.0, 1.38], ["tapi", 1.8, 2.2], ["kurang", 2.2, 2.54], ["lima", 2.54, 2.72], ["ratus!", 2.72, 2.9], ["Dia", 4.28, 4.6], ["lihat", 4.6, 4.92], ["ke", 4.92, 5.04], ["bawah,", 5.04, 5.52], ["ada", 5.82, 6.14], ["koin!", 6.14, 6.52], ["Dodo", 7.24, 7.66], ["ambil", 7.66, 7.98], ["koinnya,", 7.98, 8.5], ["lari", 8.82, 9.16], ["ke", 9.16, 9.26], ["toko!", 9.26, 9.56], ["Hmm!", 11.08, 11.46], ["Es", 11.84, 12.12], ["krim", 12.12, 12.4], ["stroberi,", 12.4, 13.04], ["enak", 13.76, 14.16], ["banget!", 14.16, 14.88]];
export const CAPS: [number, number][] = [[0, 2], [3, 3], [4, 6], [7, 7], [8, 10], [11, 11], [12, 13], [14, 16], [17, 19], [20, 20], [21, 23], [24, 25]];
export const SHOT_START: Record<string, number> = {mau: 0, koin: 84, lari: 141, enak: 213};
export const SHOT_REAL: Record<string, number> = {"mau": 0.0, "koin": 4.28, "lari": 7.24, "enak": 11.08};
export const WORDS_REAL = WORDS;
export const END_REAL = 15.9;
export const VOICE_END = 15.9;
export const WARP: [number, number][] = [[0, 0], [4.28, 2.8], [7.24, 4.7], [11.08, 7.1], [15.4, 10.0]];
const PTS: [number, number][] = [[0, 0], [4.28, 2.8], [7.24, 4.7], [11.08, 7.1], [15.4, 10.0]];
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
