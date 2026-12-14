# 24 Magnetnya Menarik Semua Benda Besi! — FINAL render (2026-12-14, siap upload terjadwal)

36 detik, 1080 frame, 30fps, 8 beat. Slot rencana 2026-12-16 19.00
WIB, user ACC produksi 2026-12-14 via WhatsApp. Audiens umum,
Not made for kids, AI disclosure Yes (rencana upload). Judul:
"Magnetnya Menarik Semua Benda Besi! 🧲 #shorts". Komentar: "Benda
besi nempel semua begini, kamu tarik paksa atau cari cara lain?"
(cron komentar runonce 2026-12-16 19.02 WIB:
arza-komentar-magnet-raksasa).
Cast Dira (hijau, resolver) + Goldman (biru tua fedora, BUKAN
penolong: kacamatanya yang kena tarik magnet) — rotasi dari
Kaleng Domino (Arza+Goldman) dan Adonan (Dira+Amira).
Set depan toko perkakas sore (custom, beda dari dalam toko pagi
23/bakery sore 22/taman 21): fasad krem-mustard papan PERKAKAS,
awning garis slate-krem, pegboard perkakas, meja kerja panjang
(magnet tapal kuda merah raksasa tengah, kotak kayu barat, papan
kayu), rak pipa besi timur, trotoar + tepi jalan.
Mekanik tarikan magnet: benda besi terbang/meluncur nempel
berlapis, bukan kejar benda kabur (Payung/Bola), bukan muncrat
(Air), bukan membesar (Adonan), bukan roboh berantai (Kaleng).

## Status
- FINAL: narasi Rehan 8 segmen stitch tempo asli (mulai
  0,12/4,35/9,35/14,35/19,35/24,35/29,35/32,65) + SFX magnet
  sinkron (besi meluncur/nempel dentang, geseran meja, kacamata
  nempel, roda troli, knock kayu + besi jatuh satu-satu, susun,
  tutup kotak + ding payoff), WORDS 43 kata retime batas ucapan
  asli, public/narasi-magnet-raksasa.mp3 36,000 dtk -17,4 LUFS,
  AUDIO.voice tersambung.
- Render chunked GitHub Actions run 49258689593 (Final720 lite
  1080 frame) success; file final ~/workspace/episode-magnet-raksasa.mp4
  720x1280 30fps 1080 frame 36,011 dtk 12,4 MB, tanpa black frame.
- QC final strip 9 titik: caption sinkron, hook magnet+benda
  nempel frame 1, kacamata nempel, troli jalan, twist papan kayu,
  payoff frontal, CTA melambai; upload_package_check dengan
  video_path PASS.
- Still proof + contact sheet warna/BW tetap di
  ~/workspace/stickman-stills/24-magnet-raksasa/.
- Render still: VIDEO=24_magnet_raksasa node scripts/stills.mjs
  ~/workspace/stickman-stills/24-magnet-raksasa 30,195,345,495,645,795,930,1035

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MCU close (important): magnet raksasa di meja, sendok
   garpu kunci terbang nempel frame 1, Dira mundur kaget.
2. tarik 4-9 MS medium: kaleng gunting kunci inggris palu meluncur
   di meja nempel berlapis, Dira menahan meja.
3. kacamata 9-14 MS medium: kacamata Goldman tertarik lepas nempel
   di magnet, Goldman meraba-raba menghadap magnet.
4. troli 14-19 FS wide: troli besi jalan sendiri mendekat,
   Dira+Goldman melompat mundur menghadap troli, papan PERKAKAS.
5. twist 19-24 MCU close (important): Dira menyelipkan papan kayu,
   benda besi + kacamata lepas jatuh satu-satu di depan papan.
6. susun 24-29 FS wide: barisan besi rapi di papan kayu, Goldman
   pasang kacamata lagi, magnet masuk kotak kayu, troli didorong
   balik ke timur.
7. payoff 29-33 MS medium: kotak kayu tertutup + barisan rapi,
   berdua berhenti tersenyum.
8. cta 33-36 MS medium: melambai frontal berhenti, kotak + barisan
   di samping.
Camera distance checker: close 25% / medium 47% / wide 28%
(camera-shots.json di folder stills). Push/pull 0 (stabil).
Face-direction gate (user 2026-12-13): gerak/menatap profil dir ke
magnet/troli/papan, gaze muka target; frontal hanya payoff
akhir/CTA berhenti. Tanpa walk front.

## Naskah narasi (43 kata, Rehan)
"Magnetnya menarik semua benda besi! Yang di meja ikut meluncur
semua! Kacamata Goldman pun ikut nempel! Trolinya sampai jalan
sendiri! Diselipkan kayu... eh, lepas semua! Disusun di kayu, jadi
rapi semua! Magnet kuat, kotaknya harus kayu! Jangan lupa like,
subscribe, dan komen ya."
Segmen per beat: hidden_files/narasi-magnet-raksasa-segmen.md di
goal youtube-shorts-channel-monetization.

## Kurang untuk lanjut
- Upload terjadwal slot 2026-12-16 19.00 WIB oleh parent
  (browser), judul/deskripsi sesuai paket, Not made for kids,
  AI disclosure Yes. Komentar pancingan cron 19.02 WIB sudah ada.

## Bukti cek (proof 2026-12-14)
- Gates engine: PASS hard=0 waived=0 warnings=0. Perintah:
  VIDEO=24_magnet_raksasa npx tsx --tsconfig
  src/videos/24_magnet_raksasa/tsconfig.json src/engine/check/gates.ts
- Camera distance checker: PASS 36 dtk close 25% medium 47% wide 28%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (fingerprint.json di folder stills + salinan hidden_files/
  fingerprints/magnet-raksasa.json, previous 23/22/21).
- Upload package checker: PASS paket tayang lengkap (tanpa
  video_path; upload-package.json di folder stills, slot
  2026-12-16 19:00, uploads_that_day=2).
- Stills 720x1280 + contact-sheet warna + BW dicek visual sendiri
  3x iterasi (framing hook/twist, troli masuk frame wide, kotak
  kayu terlihat payoff + magnet tidak nongol di atas tutup, besi
  jatuh di depan papan twist): magnet merah + benda nempel terbaca
  hook tanpa suara, tumpukan besi berlapis terbaca kacamata, troli
  masuk dari timur terbaca troli, papan kayu + besi lepas terbaca
  twist, barisan rapi + kotak tertutup terbaca payoff, papan
  PERKAKAS utuh beat wide/medium, karakter tidak kepotong, caption
  terbaca tidak menutup aksi/wajah dan tidak menyeberang segmen.
- Distinctness: Dira hijau topi kubah kecil vs Goldman biru tua
  fedora paling tinggi tidak berbagi warna dominan; BW siluet topi
  kubah + garis vs fedora + apron terbaca beda.
