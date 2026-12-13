// TIMELINE: "Kantong Tertinggal, Busnya Sudah Datang" - 46 dtk, 9 beat,
// 30fps (naskah stok 2026-12-09 bagian 2, verbatim, tidak diubah).
// FINAL: WORDS 81 kata di-retime 2026-12-13 dari batas ucapan asli
// 9 segmen Rehan (silencedetect -40dB, tempo maks 1,12x segmen
// hook/angkat/CTA), proporsional karakter di dalam tiap segmen.
export const FPS = 30;
export const OLD_TOTAL = 1380;
export const WORDS: [string, number, number][] = [
  ["Kantong", 0.15, 0.722], ["siapa", 0.722, 1.131], ["ini?", 1.131, 1.458], ["Busnya", 1.458, 1.948],
  ["sudah", 1.948, 2.357], ["mau", 2.357, 2.602], ["jalan!", 2.602, 3.011], ["Pemiliknya", 3.15, 4.008],
  ["baru", 4.008, 4.352], ["saja", 4.352, 4.695], ["naik", 4.695, 5.039], ["bus,", 5.039, 5.296],
  ["tapi", 5.296, 5.64], ["tangannya", 5.64, 6.412], ["kosong", 6.412, 6.927], ["melompong!", 6.927, 7.7],
  ["Arza", 8.15, 8.455], ["mengangkat", 8.455, 9.218], ["kantongnya", 9.218, 9.981], ["dengan", 9.981, 10.438],
  ["dua", 10.438, 10.667], ["tangan.", 10.667, 11.125], ["Berat", 11.125, 11.506], ["sekali,", 11.506, 11.964],
  ["larinya", 11.964, 12.498], ["jadi", 12.498, 12.803], ["tersendat-sendat.", 12.803, 14.024], ["Dira", 14.15, 14.494],
  ["membantu", 14.494, 15.181], ["memegang", 15.181, 15.869], ["sisi", 15.869, 16.212], ["satunya.", 16.212, 16.814],
  ["Larinya", 16.814, 17.415], ["langsung", 17.415, 18.103], ["lebih", 18.103, 18.533], ["cepat.", 18.533, 18.962],
  ["Amira", 20.15, 20.551], ["melambai", 20.551, 21.194], ["sambil", 21.194, 21.676], ["berteriak,", 21.676, 22.398],
  ["‘Tunggu!", 22.398, 22.88], ["Kantongnya", 22.88, 23.683], ["masih", 23.683, 24.084], ["ketinggalan", 24.084, 24.968],
  ["di", 24.968, 25.128], ["sini!’", 25.128, 25.449], ["Pintunya", 26.15, 26.916], ["tetap", 26.916, 27.394],
  ["terbuka", 27.394, 28.064], ["lebar.", 28.064, 28.542], ["Kantongnya", 28.542, 29.499], ["akhirnya", 29.499, 30.265],
  ["kembali", 30.265, 30.934], ["ke", 30.934, 31.126], ["tangan", 31.126, 31.7], ["pemiliknya.", 32.15, 32.906],
  ["‘Terima", 32.906, 33.359], ["kasih", 33.359, 33.737], ["banyak", 33.737, 34.19], ["ya.", 34.19, 34.341],
  ["Ini", 34.341, 34.568], ["jeruk", 34.568, 34.946], ["bekal", 34.946, 35.324], ["untuk", 35.324, 35.702],
  ["perjalanan", 35.702, 36.457], ["kalian.’", 38.15, 38.598], ["Sedikit", 38.598, 39.12], ["lari", 39.12, 39.418],
  ["saja,", 39.418, 39.716], ["seseorang", 39.716, 40.388], ["tidak", 40.388, 40.761], ["jadi", 40.761, 41.059],
  ["kehilangan", 41.059, 41.805], ["belanjaannya.", 41.805, 42.7], ["Jangan", 43.15, 43.659], ["lupa", 43.659, 43.998],
  ["like,", 43.998, 44.338], ["subscribe,", 44.338, 45.102], ["dan", 45.102, 45.356], ["komen", 45.356, 45.78],
  ["ya.", 45.78, 45.95],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 6], [7, 9], [10, 12], [13, 15],
  [16, 18], [19, 21], [22, 24], [25, 26], [27, 29], [30, 32],
  [33, 35], [36, 38], [39, 41], [42, 44], [45, 45], [46, 48],
  [49, 51], [52, 54], [55, 55], [56, 58], [59, 61], [62, 64],
  [65, 65], [66, 68], [69, 71], [72, 73], [74, 76], [77, 79],
  [80, 80],
];
export const SHOT_START: Record<string, number> = { hook: 0, naik: 90, angkat: 240, bantu: 420, panggil: 600, kembali: 780, jeruk: 960, berangkat: 1140, cta: 1290 };
export const SHOT_REAL: Record<string, number> = { hook: 0, naik: 3, angkat: 8, bantu: 14, panggil: 20, kembali: 26, jeruk: 32, berangkat: 38, cta: 43 };
export const END_REAL = 46.0;
export const VOICE_END = 46.0;
export const WARP: [number, number][] = [[0, 0], [46.0, 46.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
