# 15 Telur Retak, Jalan Pulang Penuh Rintangan — catatan produksi (staging/proof + narasi final, BELUM render/upload)

Naskah stok bagian 5 revisi anti-template 2026-12-10, 43 detik, 9 beat,
audiens umum. Pemain HANYA Arza (kuning + topi biru, bawa telur retak dua
telapak) + Dira (hijau, jalan mundur membuka jalan, menggeser kotak).
Tanpa Goldman/Amira/tamu. Set interior grocery aisle kit, tod indoor
pendant hangat, rak kaleng/kotak/botol dua sisi. Perjalanan satu arah
kontinu menyusuri aisle z=-8,80 → wadah ujung aisle z=-3,62 melewati
karung (dilangkahi), kotak (digeser Dira ke rak kiri), keranjang kit
meluncur lewat di belakang Arza. CTA persis "Jangan lupa like, subscribe,
dan komen ya." Hook: telur retak besar MCU + caption, TANPA papan teks
fisik (dihapus cek Pain 2026-12-10: papan menetap semua beat terasa
template/gimmick). Judul usulan: "Telurnya Retak, Setiap Langkah Deg-degan! 🥚 #shorts".
Pertanyaan komentar pin: "Kalau bawa telur retak, kamu jalan pelan atau
langsung lari?"

## Status
- Staging + proof saja. TIDAK ada suara (AUDIO.voice=null, WORDS timing
  sementara proporsional, wajib retime dari audio asli), TIDAK render
  video, TIDAK upload.
- Registrasi episode tidak mengubah file bersama: env
  VIDEO=15_telur_rintangan (remotion.config.ts alias @story), pola ep. 12.

## Beat / durasi (43 dtk)
1. retak 0–3 — telur retak besar di telapak Arza, ia membeku, Dira kaget.
2. jalan 3–8 — langkah pelan menyusuri aisle, Dira mundur membuka jalan.
3. karung 8–14 — karung menghalangi, Arza melangkahi, telur bergoyang.
4. kotak 14–20 — Dira menggeser kotak dari jalur ke rak kiri, isyarat lanjut.
5. keranjang 20–26 — keranjang meluncur lewat di belakang, Arza berhenti
   mendadak, telur miring lalu stabil.
6. wadah 26–32 — wadah terlihat di ujung aisle, langkah makin kecil.
7. turunkan 32–37 — telur turun ke wadah beralas kain, utuh tidak pecah.
8. payoff 37–40 — kain melipat membungkus telur, tos pelan, moral.
9. cta 40–43 — CTA persis + wave stagger, loop telur aman vs retak di tangan.

Konflik fisik suspense bergerak di semua beat cerita (1–7); payoff visual
(beat 7–8) sebelum moral; tidak ada adegan mengaku/Goldman penyelamat.

## Kamera
Interior aisle: kamera di koridor aisle (azimuth −10..+8 supaya tidak
menembus rak x=±1,15) tracking mundur mengikuti perjalanan, rak dua sisi
jadi depth. CLOSE {push:1.08, sx:−0.02, sy:0.02}, CAPTION_Y 0.85.
Push/pull TOTAL 1: push-in beat keranjang 20–26 (1.08→1.16), framing
dekat dipertahankan sampai CTA. Beat lain tracking/pan/arc kecil,
elevasi 5–13 bervariasi. Anchor set: rak aisle + pendant; tidak ada
sign GROCERY interior dan tidak ada papan teks episode.
Revisi cek Pain 2026-12-10: retak MS→MCU (telur hook lebih besar);
karung az−10/el5→az+8/el13 sy−0,06 (wadah foreground hilang dari frame,
kotak tidak lagi menutup Dira); wadah–cta sy−0,16 + Arza/Dira merapat
ke wadah + box solver wadah mengecil (kamera lebih dekat, telur di wadah
+ wajah terbaca, lantai kosong berkurang). CU dicoba dan ditolak gates
CROP, jadi tetap MCU. Durasi 43 dtk/9 beat, push/pull 1, caption 85%
tidak berubah.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
  Perintah: VIDEO=15_telur_rintangan npx tsx --tsconfig
  src/videos/15_telur_rintangan/tsconfig.json src/engine/check/gates.ts
- Audit kontinuitas batas beat (kode): posisi Arza/Dira Δ=0,000 m di semua
  8 batas; telur Δ maks 0,009 m (fase goyang), kotak/cart/kain Δ=0.
  Jarak tempuh Arza 4,96 m (maks 0,57 m/s, langkah hati-hati), Dira
  4,74 m (0,93), cart 4,37 m (1,71, meluncur cepat). Tidak ada teleport/sprint.
- Telur miring terukur: goyang karung maks 0,21 rad, miring keranjang
  maks 0,47 rad lalu stabil.
- Proof still 720×1280 tiap beat (Final720) + contact sheet warna/BW +
  hook thumbnail di ~/workspace/stickman-stills/15-telur-rintangan/.
  Dicek mata sendiri (detail di laporan tugas).

## Peningkatan terukur vs upload sebelumnya (aturan user 2026-12-10)
Vs Papan Miring (58 dtk, fasad GROCERY frontal, 4 pemain, push/pull 2)
dan Kantong Belanjaan (55 dtk):
- Durasi 43 dtk: −15 dtk dari Papan. MENINGKAT.
- Konflik suspense fisik satu perjalanan terus bergerak 7/7 beat cerita,
  tanpa berhenti moral/mengaku. MENINGKAT (desain).
- Set interior aisle (rotasi dari fasad frontal/BAKERY/counter/samping).
  MENINGKAT.
- Pemain 2 saja (Arza+Dira), rotasi kombinasi. MENINGKAT fokus.
- Push/pull total 1 (vs 2). MENINGKAT.
- Caption 85%, gates hard=0 warnings=0. TERJAGA.
- Pertanyaan komentar dua sikap spesifik. MENINGKAT di desain.
- TIDAK meningkat: narasi final belum ada (staging saja sesuai tugas).

## Cacat tersisa (jujur)
1. Narasi/SFX final belum ada; sinkron final kata–gerakan menunggu audio
   asli + retime WORDS. Jangan render final dari timing ini.
2. Keranjang meluncur tanpa pendorong (pemain hanya Arza+Dira sesuai
   naskah); dibaca sebagai keranjang lepas meluncur sendiri.
3. Rig kit tanpa genggaman jari: telur bertumpu di depan dada/telapak,
   tangan terbaca di sisi telur, bukan menggenggam.
4. Dira jalan mundur pose walk menghadap kamera (billboard rig); arah
   mundur terbaca dari posisi di depan Arza + gaze ke telur.
5. Proof beat karung sesudah revisi: wadah tidak masuk foreground,
   Dira utuh terbaca; kotak tetap foreground tengah-bawah (rintangan
   berikutnya) tapi tidak menutup Dira/subjek. Beat wadah–cta lebih
   dekat dari proof sebelumnya, lantai foreground berkurang; caption
   tetap di lantai, tidak menutup subjek.
6. Telur menutup sebagian torso kuning Arza di beat membawa; distinctness
   tetap lulus lewat topi biru vs cloche hijau+bunga (warna + siluet BW
   di contact sheet).

## Narasi final (stitch 2026-12-10)
- Rehan 9 segmen terverifikasi isi/order (faster-whisper), stitch tepat
  43,000 dtk, -16,53 LUFS, tempo maks 1,10, SFX sintetis lokal.
  Final `~/workspace/suara-referensi/rehan-telur-rintangan-final.mp3`, disalin ke
  `code/public/narasi-telur-rintangan.mp3`, AUDIO.voice tersambung, WORDS
  di-retime dari ucapan asli. Laporan:
  `~/workspace/suara-referensi/rehan-telur-rintangan-laporan.md`.
  Kredit ElevenLabs tersisa 5.262. BELUM render/upload — cek Pain dulu.
