// "Karakter lineup" — SATU still foto 4 karakter seri stickman (Arza, Dira, Amira, Goldman),
// berjejer menghadap kamera di depan toko GROCERY. Bukan video: 1 detik (30 frame), tanpa narasi/caption.
export const FPS = 30;
export const OLD_TOTAL = 30;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {lineup: 0};
export const SHOT_REAL: Record<string, number> = {lineup: 0};
export const WORDS_REAL = WORDS;
export const END_REAL = 1.0;
export const VOICE_END = 1.0;
export const WARP: [number, number][] = [[0, 0], [1, 1]];
export const warp = (t: number) => t;
