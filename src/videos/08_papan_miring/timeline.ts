// TIMELINE: "Papan yang Miring" - 58s (55s cerita 10 beat + 3s CTA spoken), 30fps.
// Narasi Rehan final 58,000 dtk tersambung 2026-12-09 (public/narasi-papan-miring.mp3).
// WORDS di-retime dari rentang ucapan asli per segmen (silencedetect final);
// kata "bruk!" dijangkar 1,80 dtk. Distribusi kata proporsional dalam rentang segmen.
export const FPS = 30;
export const OLD_TOTAL = 1740;
export const WORDS: [string, number, number][] = [
  ["Arza", 0.00, 0.30], ["berlari", 0.30, 0.78], ["terlalu", 0.78, 1.26], ["cepat...", 1.26, 1.80], ["bruk!", 1.80, 2.09], ["Papan", 2.24, 2.79],
  ["toko", 2.79, 3.25], ["jadi", 3.25, 3.71], ["miring.", 3.71, 4.45], ["Tulisannya", 6.00, 7.19], ["tercoret.", 7.19, 8.26], ["Arza", 8.26, 8.80],
  ["menunduk", 8.80, 9.77], ["malu.", 9.77, 10.42], ["Dira", 11.00, 11.40], ["berkata,", 11.40, 12.12], ["'Ayo", 12.12, 12.52], ["bilang", 12.52, 13.08],
  ["ke", 13.08, 13.32], ["Pak", 13.32, 13.64], ["Goldman,", 13.64, 14.36], ["Arza.'", 14.36, 14.92], ["Arza", 16.00, 16.46], ["menarik", 16.46, 17.20],
  ["napas.", 17.20, 17.85], ["'Pak,", 17.85, 18.40], ["maaf.", 18.40, 18.96], ["Saya", 18.96, 19.42], ["yang", 19.42, 19.88], ["menyenggolnya.'", 19.88, 21.36],
  ["Pak", 22.00, 22.31], ["Goldman", 22.31, 22.92], ["tersenyum.", 22.92, 23.76], ["'Terima", 23.76, 24.37], ["kasih", 24.37, 24.83], ["sudah", 24.83, 25.29],
  ["jujur,", 25.29, 25.82], ["Arza.'", 25.82, 26.36], ["Amira", 27.00, 27.54], ["memegang", 27.54, 28.36], ["papannya.", 28.36, 29.26], ["Dira", 29.26, 29.71],
  ["meluruskan", 29.71, 30.71], ["kakinya.", 30.71, 31.52], ["Arza", 33.00, 33.36], ["menghapus", 33.36, 34.08], ["tulisan", 34.08, 34.65], ["yang", 34.65, 35.01],
  ["tercoret", 35.01, 35.66], ["dengan", 35.66, 36.16], ["kain", 36.16, 36.52], ["lembut.", 36.52, 37.10], ["Lalu", 38.00, 38.46], ["ia", 38.46, 38.73],
  ["menulis", 38.73, 39.46], ["lagi,", 39.46, 40.01], ["pelan", 40.01, 40.56], ["dan", 40.56, 40.92], ["rapi:", 40.92, 41.47], ["'ROTI", 41.47, 42.02],
  ["SEGAR'.", 42.02, 42.75], ["Papannya", 43.00, 43.66], ["tegak", 43.66, 44.10], ["lagi!", 44.10, 44.54], ["Toko", 44.54, 44.90], ["terlihat", 44.90, 45.56],
  ["ceria", 45.56, 46.00], ["kembali.", 46.00, 46.66], ["Berani", 49.00, 49.59], ["mengaku", 49.59, 50.26], ["salah", 50.26, 50.77], ["itu", 50.77, 51.11],
  ["langkah", 51.11, 51.78], ["pertama", 51.78, 52.45], ["memperbaikinya.", 52.45, 53.80], ["Jangan", 55.00, 55.49], ["lupa", 55.49, 55.84], ["like,", 55.84, 56.26],
  ["subscribe,", 56.26, 57.02], ["dan", 57.02, 57.30], ["komen", 57.30, 57.72], ["ya", 57.72, 57.93],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 7], [8, 10], [11, 12], [13, 15], [16, 18], [19, 20], [21, 23], [24, 26], [27, 29], [30, 32], [33, 35], [36, 37], [38, 40], [41, 43], [44, 46], [47, 49], [50, 51], [52, 54], [55, 57], [58, 60], [61, 63], [64, 66], [67, 67], [68, 70], [71, 73], [74, 74], [75, 77], [78, 80], [81, 81],
];
export const SHOT_START: Record<string, number> = { bruk: 0, malu: 180, bilang: 330, maaf: 480, jujur: 660, lurus: 810, hapus: 990, tulis: 1140, tegak: 1290, moral: 1470, cta: 1650 };
export const SHOT_REAL: Record<string, number> = { bruk: 0.0, malu: 6.0, bilang: 11.0, maaf: 16.0, jujur: 22.0, lurus: 27.0, hapus: 33.0, tulis: 38.0, tegak: 43.0, moral: 49.0, cta: 55.0 };
export const END_REAL = 58.0;
export const VOICE_END = 58.0;
export const WARP: [number, number][] = [[0, 0], [58.0, 58.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
