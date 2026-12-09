// TIMELINE: Cerita 1 "Arza dan Kantong Belanjaan yang Sobek" - 55s (52s cerita 10 beat + 3s CTA), 30fps.
// Beat 11 'cta' (52-55s): "Jangan lupa like and subscribe ya" setelah moral (permintaan user 2026-12-08).
// Narasi Rehan FINAL tersambung: public/narasi-kantong-sobek.mp3 (55,000 dtk, -16,49 LUFS,
// salinan identik ~/workspace/suara-referensi/rehan-kantong-belanjaan-final.mp3).
// WORDS di-retime 2026-12-09 ke jendela ucapan asli hasil silencedetect -42dB pada file final
// (batas frasa = awal/akhir ucapan terukur; kata di dalam frasa dibagi proporsional panjang kata).
// Catatan jujur: beat 3 ucapan selesai 13,68, beat 4 mulai 16,00 -> jeda tanpa suara 2,32 dtk
// saat Amira membawa kotak kembali (aksi visual jalan terus, caption sudah hilang).
export const FPS = 30;
export const OLD_TOTAL = 1650;
export const WORDS: [string, number, number][] = [
  ["Kantong", 0.01, 0.50], ["belanjaan", 0.50, 1.14], ["Pak", 1.14, 1.35], ["Goldman", 1.35, 1.84], ["sobek!", 1.84, 2.19], ["Jeruknya", 2.19, 2.76],
  ["menggelinding", 2.76, 3.67], ["ke", 3.67, 3.82], ["mana-mana!", 3.82, 4.45], ["Arza", 5.01, 5.39], ["mengejar", 5.39, 6.15], ["satu", 6.15, 6.53],
  ["jeruk.", 6.53, 7.01], ["Dira", 7.01, 7.39], ["menjaga", 7.39, 8.05], ["jeruk", 8.05, 8.53], ["yang", 8.53, 8.91], ["lain.", 8.91, 9.29],
  ["Amira", 10.02, 10.47], ["mengambil", 10.47, 11.27], ["kotak", 11.27, 11.72], ["kosong", 11.72, 12.25], ["di", 12.25, 12.43], ["dekat", 12.43, 12.88],
  ["pintu", 12.88, 13.32], ["toko.", 13.32, 13.68], ["Satu", 16.00, 16.35], ["jeruk", 16.35, 16.79], ["berhenti", 16.79, 17.49], ["tepat", 17.49, 17.93],
  ["di", 17.93, 18.10], ["kaki", 18.10, 18.45], ["Arza.", 18.45, 18.80], ["Hampir", 19.25, 19.89], ["terinjak!", 19.89, 20.74], ["Pelan-pelan,", 21.02, 22.20],
  ["Arza", 22.20, 22.63], ["mengambilnya", 22.63, 23.92], ["dengan", 23.92, 24.56], ["dua", 24.56, 24.89], ["tangan.", 24.89, 25.53], ["Jeruk", 26.02, 26.59],
  ["dimasukkan", 26.59, 27.73], ["satu-satu.", 27.73, 28.76], ["Amira", 28.76, 29.33], ["menghitung,", 29.33, 30.47], ["'Satu,", 30.47, 30.93], ["dua,", 30.93, 31.27],
  ["tiga!'", 31.27, 31.73], ["Pak", 32.01, 32.32], ["Goldman", 32.32, 33.05], ["tersenyum.", 33.05, 33.99], ["'Terima", 33.99, 34.62], ["kasih,", 34.62, 35.14],
  ["anak-anak", 35.14, 36.08], ["hebat!'", 36.08, 36.60], ["Kotaknya", 37.02, 37.69], ["diangkat", 37.69, 38.37], ["bertiga.", 38.37, 38.96], ["Ringan", 38.96, 39.46],
  ["sekali", 39.46, 39.97], ["kalau", 39.97, 40.39], ["bersama!", 40.39, 40.98], ["Jeruk-jeruk", 42.02, 42.99], ["itu", 42.99, 43.26], ["selamat.", 43.26, 43.88],
  ["Tidak", 44.21, 44.65], ["ada", 44.65, 44.92], ["yang", 44.92, 45.28], ["hilang", 45.28, 45.81], ["satu", 45.81, 46.16], ["pun.", 46.16, 46.43],
  ["Menolong", 47.01, 47.83], ["bersama", 47.83, 48.54], ["membuat", 48.54, 49.25], ["pekerjaan", 49.25, 50.17], ["berat", 50.17, 50.68], ["jadi", 50.68, 51.09],
  ["ringan.", 51.09, 51.70], ["Jangan", 52.01, 52.49], ["lupa", 52.49, 52.81], ["like", 52.81, 53.13], ["and", 53.13, 53.38], ["subscribe", 53.38, 54.10],
  ["ya", 54.10, 54.26],
];
export const CAPS: [number, number][] = [
  [0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 17], [18, 20], [21, 23],
  [24, 25], [26, 28], [29, 31], [32, 34], [35, 37], [38, 40], [41, 43], [44, 46],
  [47, 48], [49, 51], [52, 54], [55, 55], [56, 58], [59, 61], [62, 62], [63, 65],
  [66, 68], [69, 71], [72, 74], [75, 77], [78, 78], [79, 81], [82, 84],
];
export const SHOT_START: Record<string, number> = {
  sobek: 0, kejar: 150, kotak: 300, injak: 480, ambil: 630, hitung: 780, terima: 960, angkat: 1110, selamat: 1260, moral: 1410, cta: 1560,
};
export const SHOT_REAL: Record<string, number> = {
  sobek: 0.0, kejar: 5.0, kotak: 10.0, injak: 16.0, ambil: 21.0, hitung: 26.0, terima: 32.0, angkat: 37.0, selamat: 42.0, moral: 47.0, cta: 52.0,
};
export const END_REAL = 55.0;
export const VOICE_END = 55.0;
export const WARP: [number, number][] = [[0, 0], [55.0, 55.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
