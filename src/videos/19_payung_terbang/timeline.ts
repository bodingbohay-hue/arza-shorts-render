// TIMELINE: "Payungnya Terbang, Arza Kehujanan!" - 15 dtk, 6 beat x 2,5 dtk,
// 30fps = 450 frame (naskah final 2026-12-14). PROOF: WORDS 25 kata =
// retime dari batas ucapan Rehan asli (seg1 tempo1.25 seg2 1.0 seg3 1.08
// seg4 1.17 seg5 1.25; beat nyangkut jeda hujan tanpa kata).
export const FPS = 30;
export const OLD_TOTAL = 450;
export const WORDS: [string, number, number][] = [
  ["Payungnya", 0.080, 0.806], ["terbang!", 0.806, 1.451], ["Arza", 1.451, 1.774], ["kehujanan!", 1.774, 2.580],
  ["Dikejar,", 2.600, 3.429], ["malah", 3.429, 3.947], ["nyangkut!", 3.947, 4.880], ["Eh,", 7.600, 7.856],
  ["di", 7.856, 8.026], ["bawahnya", 8.026, 8.707], ["ada", 8.707, 8.963], ["anak", 8.963, 9.304],
  ["kucing!", 9.304, 9.900], ["Ya", 10.080, 10.245], ["sudah,", 10.245, 10.740], ["berteduh", 10.740, 11.400],
  ["bertiga", 11.400, 11.978], ["saja.", 11.978, 12.390], ["Jangan", 12.420, 12.847], ["lupa", 12.847, 13.131],
  ["like,", 13.131, 13.487], ["subscribe,", 13.487, 14.198], ["dan", 14.198, 14.411], ["komen", 14.411, 14.767],
  ["ya.", 14.767, 14.980],
];
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 6], [7, 9], [10, 12], [13, 15], [16, 18], [19, 21], [22, 24]];
export const SHOT_START: Record<string, number> = { hook: 0, kejar: 75, nyangkut: 150, twist: 225, payoff: 300, cta: 375 };
export const SHOT_REAL: Record<string, number> = { hook: 0, kejar: 2.5, nyangkut: 5, twist: 7.5, payoff: 10, cta: 12.5 };
export const END_REAL = 15.0;
export const VOICE_END = 15.0;
export const WARP: [number, number][] = [[0, 0], [15.0, 15.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
