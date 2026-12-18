# 29 Bayangan Arza Kabur Sendiri! — video track (2026-12-18)

36 detik, 1080 frame, 30fps, 8 beat. Slot **2026-12-19 08.00
WIB**. Audiens umum, Not made for kids, AI disclosure Yes.
Judul: "Bayangan Arza Kabur Sendiri! 🌞 #shorts". Deskripsi:
Bayangan Arza lepas dan kabur sendiri! Dira bisa nangkapnya
pakai cara apa? #Arza #Animasi #CeritaKeluarga #Shorts #fyp
#belajaranak #anakanak #fyppppp
Komentar pancingan: "Bayanganmu kabur sendiri begini, kamu
kejar atau kamu tunggu dia balik?" (cron runonce
`arza-bait-bayangan-kabur-2026-12-19` 2026-12-19 08.02 WIB,
akun muspik999@gmail.com saja).
Cast Arza (kuning/topi biru) + Dira (hijau, resolver: posisi
matahari). Amira+Goldman tidak tampil (variasi pemain).
Set halaman rumah siang terik (custom): tanah krem terang,
pagar kayu cokelat, pohon besar kanan + bayangan pohon di
tanah, pagar kecil kiri, matahari kuning, titik terang tengah
halaman, sudut rumah kiri. Beda dari teras sore 28 / dalam
toko pagi 27 / depan toko malam 26.
Mekanik bayangan lepas dari badan: bayangan siluet hitam
bertopi bergerak sendiri melawan pemiliknya — bukan kejar
benda/muncrat/membesar/roboh/magnet/tuas/gesekan/tekanan isi.
Bayangan Dira tetap menempel di kakinya (kontras).

## Status
- STAGING/PROOF 2026-12-18: stage/set/takes/timeline/look/
  solids lengkap, AUDIO.voice null (narasi Rehan BELUM dibuat,
  WORDS timing rencana per beat), proof stills + contact sheet
  warna/BW di ~/workspace/stickman-stills/29-bayangan-kabur/.
- Render still: VIDEO=29_bayangan_kabur node scripts/stills.mjs
  ~/workspace/stickman-stills/29-bayangan-kabur
  0,60,195,300,495,645,765,915,1035
- Audio stitch siap: audio-stitch.py di folder ini (8 segmen
  Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-bayangan-kabur-seg/ + SFX
  sintesis + music bed pad terus berjalan ->
  public/narasi-bayangan-kabur.mp3 36,000 dtk loudnorm -14
  LUFS; otomatis mux ~/workspace/episode-bayangan-kabur-video.mp4
  -> ~/workspace/episode-bayangan-kabur.mp4 bila video track
  ada). Diuji segmen dummy: stitch 36,000 dtk, audio QC PASS
  -14,4 LUFS TP -1,7 dBTP tanpa dead air.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MS medium: bayangan hitam Arza sudah berlari
   menjauh ke kiri tanpa badan, tanah di kaki Arza kosong,
   Dira menunjuk, pohon kanan terlihat sejak frame 1.
2. kejar 4-9 FS wide tracking: Arza berlari profil mengejar,
   bayangan lompat pagar kecil, mengejek berkacak pinggang di
   balik pagar, Arza berhenti menatap pagar.
3. ngumpet 9-14 MS medium: bayangan melesat balik melewati
   Arza, ngumpet di bayangan pohon, ujung kepala+topi
   menyembul berdenyut, Arza mengendap mengintip.
4. tangkap 14-19 MS medium: Arza menerkam tanah kosong,
   bayangan meluncur ke belakangnya berkacak pinggang, Dira
   eureka posisi matahari.
5. twist 19-24 MCU close (important, satu-satunya close +
   push-in satu-satunya 1,06): Dira menuntun Arza berdiri
   tepat di bawah matahari tengah halaman, bayangan menyusut
   jadi lingkaran kecil persis di bawah kaki.
6. balik 24-29 FS wide: bayangan memanjang menempel lagi,
   Arza lompat kecil dua kali bayangannya ikut persis sama.
7. payoff 29-33 MS medium: nari kecil berdua, dua bayangan
   ikut nari, bayangan Arza mengacungkan jempol.
8. cta 33-36 MS medium: berdua melambai frontal berhenti,
   bayangan ikut melambai, loop ke hook bayangan berlari.
Camera distance checker: close 14% / medium 58% / wide 28%.
Face-direction gate (user 2026-12-13): muka+badan profil
ngadep bayangan/arah lari di semua beat bergerak, frontal
hanya CTA melambai berhenti.
Sub-gerak tiap 2-3 dtk: bayangan berlari/mengejek/menyembul/
berkacak pinggang, lompat pagar dua arah, menyusut-memanjang,
lompat sama, nari.

## Naskah narasi rencana (32 kata, Rehan — BELUM direkam)
"Bayanganku kabur sendiri! Dikejar, dia lompat pagar! Ngumpet
di bayangan pohon! Ditangkap, malah pindah! Berdiri di bawah
matahari... Balik lagi bayanganku! Bayangan nurut, ikut nari!
Jangan lupa like, subscribe, dan komen ya."
SFX (sudah di audio-stitch.py): langkah lari di tanah, lompat
pagar, daun pohon, terkaman tanah, denging matahari, bayangan
menempel, musik nari kecil, ding payoff.

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-bayangan-kabur-seg/seg1..8.mp3,
  jalankan audio-stitch.py (mux otomatis ke
  ~/workspace/episode-bayangan-kabur.mp4), audio_qc_check +
  upload_package_check pada file mux. Bila batas ucapan asli
  bergeser jauh dari WORDS rencana, retime timeline.ts +
  render ulang video track sebelum mux.
- Upload terjadwal slot 2026-12-19 08.00 WIB paket
  ~/workspace/goals/youtube-shorts-channel-monetization/hidden_files/paket-bayangan-kabur.json,
  Not made for kids, AI disclosure Yes.
- Ukur view 1/6/24/72 jam umur sama vs Koper/Gerobak Es.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
- Camera distance checker: PASS 36 dtk close 14% medium 58%
  wide 28%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (previous 28/27/26).
- Pre-upload score gate: PASS Hook 90 Hold 87 Payoff 88
  Share 86 Platform 90 rata-rata 88,2, tepat 3 perbaikan
  naskah (bayangan jelas lepas frame 1; ngumpet beda lewat
  ujung kepala menyembul; pohon terlihat sejak hook) —
  ketiganya diterapkan di staging.
- Distinctness: Arza kuning topi biru / Dira hijau; tanah krem
  terang, bayangan hitam pekat kontras, pohon hijau kanan,
  pagar cokelat, matahari kuning; BW siluet topi berparuh vs
  cloche hijau.

## Video track final 2026-12-18
Render Final720 lite chunked GH Actions run 50202992863 sukses
-> ~/workspace/episode-bayangan-kabur-video.mp4 720x1280 30fps
1080 frame 36,000 dtk video (36,011 dtk container), 0 black
frame, strip 9 titik dari file final dicek visual
(~/workspace/stickman-stills/29-bayangan-kabur/strip-final.jpg)
cocok proof. Commit staging c4ae623. Menunggu narasi Rehan
parent: jalankan audio-stitch.py -> mux otomatis
~/workspace/episode-bayangan-kabur.mp4, lalu audio_qc_check +
upload_package_check sebelum upload terjadwal.
