# 16 Kucing di Rak Roti — catatan produksi (FINAL render 2026-12-12, BELUM upload)

Naskah lama verbatim dari paket-kucing-besok-2026-12-12 (keputusan user
2026-12-11: naskah lama jangan diubah; file perbaikan-hook DITOLAK, tidak
dipakai), dipadatkan 47 → 44 detik tanpa memotong beat. Pemain Arza
(kuning + topi biru berparuh), Dira (hijau + cloche hijau), Goldman
(tertinggi, fedora cokelat, setelan biru tua, dasi merah, celemek krem;
baru keluar pintu BAKERY beat 6). Set fasad BAKERY golden sore (beda
waktu dari Label pagi; awning pink + fasad krem kontras, tidak kuning
semua), rak display roti depan toko, crates foreground tepi, lampu
jalan. Prop baru: kucing oranye sederhana (badan oval, kepala bulat,
telinga segitiga, ekor melengkung berbelang, rig prop beranimasi di
set.tsx/stage.ts), bungkus roti miring, kotak kosong beralas kain biru,
papan penutup celah samping rak, wadah terpisah abu-biru bertanda
silang merah untuk bungkus tersentuh (roti tersentuh TIDAK dijual lagi,
tidak ada memberi makan kucing dari rak). Judul naskah: "Ada Kucing di
Rak Roti, Turunnya Bagaimana? 🐱 #shorts". Teks hook: "KUCING DI RAK
ROTI!". Pertanyaan komentar pin: "Kalau lihat kucing di rak toko, kamu
panggil pemilik toko atau coba turunkan sendiri?"

## Status
- FINAL: narasi Rehan 9 segmen di-stitch 44,000 dtk (-16,55 LUFS, TP -2,21),
  WORDS 78 kata di-retime, AUDIO.voice tersambung, render chunked GH Actions
  run 48946398557 sukses, file ~/workspace/episode-kucing-di-rak-roti.mp4
  (720x1280, 30fps, 1320 frame). BELUM upload — slot 19.00 WIB.
- Registrasi episode tidak mengubah file bersama: env
  VIDEO=16_kucing_di_rak_roti (remotion.config.ts alias @story), pola
  episode 14/15.
- Caption hook terbaca detik pertama tanpa suara: caption beat 1 mulai
  0,12 dtk berisi narasi verbatim "ada kucing duduk di rak roti!"
  (caption engine = kata narasi; teks hook "KUCING DI RAK ROTI!" adalah
  teks hook/judul naskah, bukan caption — narasi tidak diubah).
  Caption 85% (look.ts CAPTION_Y).

## Beat / durasi (44 dtk, 9 beat)
1. hook 0–2,8 — MCU close: kucing oranye duduk di rak, bungkus miring,
   Arza menunjuk kaget.
2. raih 2,8–8,2 — Arza meraih pelan, kucing mundur di rak, bungkus
   makin miring (tilt 0,28→0,52 rad).
3. tahan 8,2–13,6 — Dira menahan bungkus (tilt stabil 0,34) + isyarat
   berhenti (palm) ke Arza.
4. kotak 13,6–18,8 — Arza ambil kotak beralas kain, letakkan di bawah
   rak, tepuk/present; Dira tetap menahan.
5. lompat 18,8–24,4 — semua mundur, kucing menatap kotak, crouch, lalu
   melompat parabola (lf68–104) mendarat di kain, squash lalu duduk;
   berhenti saat mendarat.
6. periksa 24,4–29,8 — Goldman keluar pintu, mengelilingi ujung kiri
   rak, periksa bungkus, pisahkan bungkus tersentuh ke wadah terpisah.
7. celah 29,8–35,0 — Goldman pasang papan tutup celah samping rak;
   kucing tenang di kotak.
8. payoff 35,0–40,6 — pull-back SATU-SATUNYA ke wide: rak rapi, kucing
   tenang di kotak, tiga teman tersenyum/cheer.
9. cta 40,6–44,0 — CTA persis "Jangan lupa like, subscribe, dan komen
   ya." + wave stagger; loop kucing di kotak bawah vs hook di rak.

## Kamera (aturan user 2026-12-11: variasikan wide/medium/close)
Hook MCU close → raih MCU medium rapat → tahan MS medium rapat →
kotak FS medium-wide → lompat FS wide-ish + pan pendek mengikuti
lompatan lalu berhenti → periksa MS medium → celah FS medium-wide →
payoff pull-back ke wide terlebar → CTA FS medium-wide (lebih dekat
dari payoff). Push/pull TOTAL 1: pull-back payoff push 1,00→0,84
(dolly 35,0–40,6); CTA push 1,00 statis tanpa creep.
Iterasi framing 2026-12-12 (cacat cek visual koordinator): raih/tahan
subject arza+dira+prop:cat (bukan prop:rack yang melebarkan bbox),
sy negatif (-0,18/-0,20) + fov 38 — anak ~25–29% tinggi frame,
kucing+bungkus miring utuh, strip jalan gelap 0% (trotoar+caption di
bawah kaki). Celah FS fov 34 sy 0,03, CTA FS fov 34 sy -0,01: jalan
gelap ~7–9%. Payoff sy -0,16 sx 0,10: framing naik, jalan gelap
~12%, sign BAKERY utuh dalam frame. Periksa sx 0,12 + azimuth
28→20: Goldman utuh, lepas dari tiang lampu x=-6,75 z=7,9 (tiang di
tepi kiri frame). Kotak: Arza view front sejak lf125 (bend/present)
supaya wajah tidak tertutup rambut dari samping. Celah: Goldman
menyamping ke (-6,48, 6,08) sesudah papan terpasang supaya papan
penutup celah terbaca; awal payoff disinkronkan (Δ batas beat 0).
Sign BAKERY keluar bersih di atas frame pada beat dekat, tidak
terpotong sebagian; identitas toko dari fasad pink + awning + rak
roti. Caption 85%.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
  Perintah: VIDEO=16_kucing_di_rak_roti npx tsx --tsconfig
  src/videos/16_kucing_di_rak_roti/tsconfig.json src/engine/check/gates.ts
  (node_modules dipasang via npm ci; chrome headless shell disalin dari
  cache kit untuk render still lokal karena unduhan remotion.media
  diblokir proxy 403).
- Audit kontinuitas batas beat (kode stage/propState): posisi
  Arza/Dira/Goldman Δ=0,000 m di semua batas (Goldman baru masuk dari
  pintu beat periksa); kucing Δ maks 0,004 m (napas), parcel/box/board
  Δ=0. Kecepatan maks Arza 0,73 m/s, Dira 0,85 m/s, Goldman 1,43 m/s,
  kucing 1,86 m/s (lompatan). Tidak ada teleport/sprint.
- Typecheck `npx tsc --noEmit -p .../tsconfig.json`: 529 error JSX R3F
  pre-existing (episode 15 juga 419 error kelas sama; tipe JSX three
  tidak termuat di config) — bukan error logika file baru; gates +
  bundle Remotion lolos.
- Proof still 720×1280 tiap beat (Final720) + contact sheet warna/BW +
  hook thumbnail 180×320 & 90×160 di
  ~/workspace/stickman-stills/16-kucing-di-rak-roti/.
  Frame: beat01 f30, beat02 f210, beat03 f360, beat04 f555,
  beat05 f654 (kucing jelas airborne di atas kotak, lf90 parabola
  lf68–104; f649/f659/f663 ditolak karena terbaca duduk di rak),
  beat06 f872, beat07 f1040 (papan terpasang + Goldman menyamping),
  beat08 f1185, beat09 f1275. Iterasi framing 2026-12-12 dicek mata
  sendiri per still + contact sheet warna/BW: beat2/3 anak ~25–29%,
  jalan gelap 0%, kucing+bungkus utuh; beat7/9 jalan gelap ~7–9%
  dan lebih dekat dari payoff; beat8 wide terlebar, jalan gelap
  ~12%, sign BAKERY utuh; beat6 Goldman utuh lepas tiang lampu;
  beat4 wajah Arza terbaca front 3/4.

## Cacat tersisa (jujur)
1. WORDS retime dari batas ucapan segmen + proporsional karakter,
   bukan whisper word-timestamp; sinkron beat terverifikasi strip,
   sinkron kata per kata aproksimasi.
2. Caption beat 1 = narasi verbatim, bukan teks hook "KUCING DI RAK
   ROTI!" (engine caption dari WORDS; naskah tidak diubah).
3. Rig kit tanpa genggaman jari: tangan Dira/Goldman terbaca di dekat
   bungkus/papan, bukan menggenggam; kotak diangkat di depan Arza
   (carryWalk), bukan dipegang dua sisi.
4. Kucing bentuk sederhana prop (bukan rig hewan berkaki empat penuh):
   duduk/lompat terbaca, kaki depan lurus, tidak ada langkah jalan.
5. Sign BAKERY hanya tampil utuh di payoff wide; beat dekat keluar
   bersih di atas frame demi subjek besar. Di payoff tiang lampu
   foreground masih menyentuh tepi huruf B (teks tetap terbaca
   BAKERY); menggeser lebih jauh akan memotong tepi kanan sign.
7. Trotoar foreground di bawah kaki + caption masih ~25% bawah frame
   pada beat rapat (jalan gelapnya sudah 0–12%); itu area caption
   85%, bukan strip aspal kosong.
8. Warna papan penutup celah mirip rak kayu sehingga papan terbaca
   sebagai bidang plank di kiri Goldman, bukan kontras mencolok.
6. Goldman mengelilingi ujung kiri rak saat keluar pintu supaya tidak
   menembus rak; jalur sedikit memutar.
