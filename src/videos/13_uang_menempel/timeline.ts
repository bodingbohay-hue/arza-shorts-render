// TIMELINE: "Uang Menempel di Tangan Arza" - 44 dtk, 9 beat, 30fps
// (naskah stok bagian 1 revisi anti-template 2026-12-10).
// Narasi Rehan final tersambung (AUDIO.voice); WORDS di-retime dari
// ucapan asli (word-timestamp faster-whisper ditransform tempat+tempo,
// tempo maks 1,10). Laporan: suara-referensi/rehan-uang-menempel-laporan.md.
// Aksi kunci dirancang mendarat di kata: "menempel" beat1, "pindah"
// beat2, "dua lembar" beat3, "dahi" beat4, "memisahkan" beat5,
// "Lepas!" beat6, "nampan kasir" beat7.
export const FPS = 30;
export const OLD_TOTAL = 1320;
export const WORDS: [string, number, number][] = [
  ["Lho,", 0.0, 0.336], ["uang", 0.336, 0.841], ["kembaliannya", 0.841, 1.588], ["menempel", 1.588, 1.995],
  ["di", 1.995, 2.088], ["tangan", 2.088, 2.409], ["Arza!", 2.409, 2.782], ["Dikibaskan", 3.026, 3.937],
  ["pelan-pelan,", 3.937, 4.754], ["uangnya", 4.754, 5.718], ["malah", 5.718, 6.18], ["pindah", 6.18, 6.791],
  ["ke", 6.791, 6.925], ["lengan", 6.925, 7.177], ["baju.", 7.177, 7.765], ["Amira", 7.991, 8.399],
  ["menarik", 8.399, 8.917], ["tepinya", 8.917, 9.502], ["hati-hati.", 9.502, 10.161], ["Ternyata", 10.161, 11.43],
  ["dua", 11.43, 11.911], ["lembar", 11.911, 12.364], ["menempel", 12.364, 12.97], ["jadi", 12.97, 13.181],
  ["satu.", 13.181, 13.623], ["Ditiup", 14.002, 14.583], ["Arza,", 14.583, 15.027], ["uangnya", 15.027, 16.088],
  ["terbang", 16.088, 16.644], ["sebentar", 16.644, 17.406], ["lalu", 17.406, 18.087], ["menempel", 18.087, 18.833],
  ["di", 18.833, 18.978], ["dahi.", 18.978, 19.269], ["Amira", 19.985, 20.509], ["menyelipkan", 20.509, 21.277],
  ["tepi", 21.277, 21.681], ["struknya,", 21.681, 22.237], ["memisahkan", 22.237, 23.465], ["uang", 23.465, 23.826],
  ["itu", 23.826, 24.249], ["pelan-pelan", 24.249, 25.323], ["sekali.", 25.323, 25.628], ["Lepas!", 26.002, 26.635],
  ["Satu", 26.635, 27.456], ["lembar", 27.456, 27.96], ["melayang", 27.96, 28.727], ["turun", 28.727, 29.418],
  ["dan", 29.418, 29.64], ["ditangkap", 29.64, 30.397], ["Arza.", 30.397, 30.824], ["Kelebihannya", 31.958, 32.936],
  ["ditaruh", 32.936, 33.491], ["kembali", 33.491, 34.047], ["di", 34.047, 34.18], ["nampan", 34.18, 34.58],
  ["kasir,", 34.58, 35.18], ["jumlahnya", 35.18, 36.313], ["sekarang", 36.313, 36.736], ["pas.", 36.736, 37.136],
  ["Panik", 37.947, 38.36], ["sebentar,", 38.36, 38.914], ["selesai", 38.914, 40.049], ["juga.", 40.049, 40.497],
  ["Jangan", 40.899, 41.245], ["lupa", 41.245, 41.55], ["like,", 41.55, 41.886], ["subscribe,", 41.886, 42.748],
  ["dan", 42.748, 43.173], ["komen", 43.173, 43.505], ["ya.", 43.505, 43.717],
];
export const CAPS: [number, number][] = [
  [0,2], [3,4], [5,6], [7,9], [10,12], [13,14], [15,17],
  [18,20], [21,22], [23,24], [25,27], [28,30], [31,33], [34,36],
  [37,39], [40,42], [43,45], [46,48], [49,50], [51,53], [54,56],
  [57,59], [60,61], [62,63], [64,66], [67,68], [69,70],
];
export const SHOT_START: Record<string, number> = {menempel: 0, kibas: 90, tarik: 240, tiup: 420, struk: 600, lepas: 780, hitung: 960, payoff: 1140, cta: 1230};
export const SHOT_REAL: Record<string, number> = {menempel: 0.0, kibas: 3.0, tarik: 8.0, tiup: 14.0, struk: 20.0, lepas: 26.0, hitung: 32.0, payoff: 38.0, cta: 41.0};
export const END_REAL = 44.0;
export const VOICE_END = 44.0;
export const WARP: [number, number][] = [[0, 0], [44.0, 44.0]];
export const warp = (t: number): number => t;
export const WORDS_REAL = WORDS;
export const CAPTIONS = CAPS;
