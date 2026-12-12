// TIMELINE: "Kucing di Rak Roti" - 44 dtk, 9 beat, 30fps (naskah lama
// verbatim paket-kucing-besok-2026-12-12, dipadatkan 47->44 tanpa potong beat).
// Narasi Rehan final tersambung (AUDIO.voice, stitch 2026-12-12, 44,000 dtk,
// -16,55 LUFS, TP -2,21 dBTP); WORDS 78 kata di-retime dari batas ucapan asli
// tiap segmen (silencedetect) + proporsional karakter di dalam segmen.
export const FPS = 30;
export const OLD_TOTAL = 1320;
export const WORDS: [string, number, number][] = [
  ["Ada", 0.12, 0.438], ["kucing", 0.438, 0.993], ["duduk", 0.993, 1.47], ["di", 1.47, 1.708],
  ["rak", 1.708, 2.025], ["roti!", 2.025, 2.502], ["Arza", 2.92, 3.257], ["meraih", 3.257, 3.73],
  ["pelan-pelan", 3.73, 4.54], ["ke", 4.54, 4.742], ["arah", 4.742, 5.079], ["kucing,", 5.079, 5.619],
  ["kucingnya", 5.619, 6.294], ["malah", 6.294, 6.699], ["mundur", 6.699, 7.171], ["menjauh.", 7.171, 7.779],
  ["Dira", 8.32, 8.671], ["menahan", 8.671, 9.233], ["rotinya", 9.233, 9.794], ["agar", 9.794, 10.145],
  ["tidak", 10.145, 10.566], ["jatuh.", 10.566, 11.058], ["'Berhenti,", 11.058, 11.83], ["Za.", 11.83, 12.111],
  ["Jangan", 12.111, 12.602], ["dikejar.'", 12.602, 13.304], ["Arza", 13.72, 14.109], ["menyiapkan", 14.109, 14.965],
  ["kotak", 14.965, 15.431], ["kosong", 15.431, 15.976], ["beralas", 15.976, 16.598], ["kain", 16.598, 16.987],
  ["di", 16.987, 17.221], ["bawah", 17.221, 17.687], ["rak.", 17.687, 18.076], ["Semua", 18.92, 19.358],
  ["mundur", 19.358, 19.869], ["perlahan", 19.869, 20.525], ["memberi", 20.525, 21.109], ["ruang.", 21.109, 21.62],
  ["Kucingnya", 21.62, 22.35], ["turun", 22.35, 22.787], ["sendiri", 22.787, 23.371], ["ke", 23.371, 23.59],
  ["kotak.", 23.59, 24.101], ["Goldman", 24.52, 25.058], ["memeriksa", 25.058, 25.73], ["rotinya", 25.73, 26.268],
  ["dan", 26.268, 26.537], ["memisahkan", 26.537, 27.276], ["bungkus", 27.276, 27.814], ["yang", 27.814, 28.15],
  ["tersentuh", 28.15, 28.823], ["kucing.", 28.823, 29.361], ["Celah", 29.92, 30.366], ["samping", 30.366, 30.96],
  ["rak", 30.96, 31.257], ["ditutup", 31.257, 31.851], ["supaya", 31.851, 32.371], ["kucingnya", 32.371, 33.114],
  ["tidak", 33.114, 33.559], ["masuk", 33.559, 34.005], ["lagi.", 34.005, 34.45], ["Tidak", 35.12, 35.645],
  ["dikejar,", 35.645, 36.432], ["tidak", 36.432, 36.957], ["ada", 36.957, 37.307], ["yang", 37.307, 37.744],
  ["rusak,", 37.744, 38.357], ["semua", 38.357, 38.882], ["aman.", 38.882, 39.407], ["Jangan", 40.72, 41.215],
  ["lupa", 41.215, 41.569], ["like,", 41.569, 41.993], ["subscribe,", 41.993, 42.771], ["dan", 42.771, 43.054],
  ["komen", 43.054, 43.479], ["ya.", 43.479, 43.762],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 15], [16, 18], [19, 21],
  [22, 24], [25, 25], [26, 28], [29, 31], [32, 34], [35, 37], [38, 40], [41, 43],
  [44, 44], [45, 47], [48, 50], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65],
  [66, 68], [69, 70], [71, 73], [74, 76], [77, 77],
];
export const SHOT_START: Record<string, number> = { hook: 0, raih: 84, tahan: 246, kotak: 408, lompat: 564, periksa: 732, celah: 894, payoff: 1050, cta: 1218 };
export const SHOT_REAL: Record<string, number> = { hook: 0, raih: 2.8, tahan: 8.2, kotak: 13.6, lompat: 18.8, periksa: 24.4, celah: 29.8, payoff: 35.0, cta: 40.6 };
export const END_REAL = 44.0;
export const VOICE_END = 44.0;
export const WARP: [number, number][] = [[0, 0], [44.0, 44.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
