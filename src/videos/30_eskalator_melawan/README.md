# 30 Eskalatornya Melawan, Lari-lari Nggak Sampai! — video track (2026-12-18)

38 detik, 1140 frame, 30fps, 8 beat. Slot **2026-12-19 19.00
WIB**. Audiens umum, Not made for kids, AI disclosure Yes.
Judul: "Eskalatornya Melawan, Lari-lari Nggak Sampai! 🏬
#shorts". Deskripsi: Arza lari di eskalator tapi nggak
sampai-sampai! Goldman bisa benerin pakai cara apa? #Arza
#Animasi #CeritaKeluarga #Shorts #fyp #belajaranak #anakanak
#fyppppp
Komentar pancingan: "Salah naik eskalator begini, kamu lari
terus atau turun dan pindah sebelahnya?" (cron runonce
`arza-bait-eskalator-melawan-2026-12-19` 2026-12-19 19.02 WIB,
akun muspik999@gmail.com saja).
Cast Arza (kuning/topi biru, lari di tempat) + Amira (ungu,
ulurkan tangan dari lantai atas) + Goldman (biru tua/cokelat
fedora, resolver: tunjuk papan -> pindah eskalator sebelah).
Dira tidak tampil (variasi pemain).
Set dalam mall terang (custom): lantai bawah krem-teal,
dinding toko dua lantai + balkon + lampu gantung + bunting,
lantai atas kanan pagar kaca, dua eskalator diagonal besar
kiri-bawah ke kanan-atas — depan panel teal anak tangga +
chevron merah bergerak TURUN melawan Arza, belakang panel
hijau chevron hijau bergerak NAIK, papan arah panah merah
turun/hijau naik di kiri bawah sejak hook. Beda dari teras
sore 28 / dalam toko pagi 27 / depan toko malam 26.
Mekanik gerak tanpa pindah: lari sekencang apa pun tetap di
titik sama — bukan tekanan/gesekan/kejar/muncrat/magnet.

## Status
- STAGING/PROOF 2026-12-18: stage/set/takes/timeline/look/
  solids lengkap, AUDIO.voice null (narasi Rehan BELUM dibuat,
  WORDS timing rencana per beat), proof stills + contact sheet
  warna/BW di ~/workspace/stickman-stills/30-eskalator-melawan/.
- Render still: VIDEO=30_eskalator_melawan node
  scripts/stills.mjs ~/workspace/stickman-stills/30-eskalator-melawan
  0,60,210,390,570,735,885,1005,1095
- Audio stitch siap: audio-stitch.py di folder ini (8 segmen
  Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-eskalator-melawan-seg/ +
  SFX sintesis + music bed pad terus berjalan ->
  public/narasi-eskalator-melawan.mp3 38,000 dtk loudnorm
  -14 LUFS; otomatis mux
  ~/workspace/episode-eskalator-melawan-video.mp4 ->
  ~/workspace/episode-eskalator-melawan.mp4 bila video track
  ada). Diuji segmen dummy: stitch 38,000 dtk, audio QC PASS
  -14,3 LUFS TP -1,8 dBTP tanpa dead air.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MS medium: eskalator diagonal besar utuh frame 1,
   Arza lari naik tetap di titik sama, anak tangga + chevron
   merah bergerak turun, papan panah terlihat, Amira+Goldman
   menatap dari lantai atas. (Naskah menulis wide; camera
   checker menolak beat-1 wide — MS grup tetap menampilkan
   diagonal+papan+grup utuh, pola ep25/26/28.)
2. kencang 4-10 MS medium tracking arc -> FS wide pull-back:
   lari lebih kencang keringatan, posisi tetap, papan panah
   turun jelas. (Checker menolak medium berurutan >15 dtk.)
3. dibantu 10-16 MS medium: Amira ulurkan tangan dari atas,
   Arza meraih sambil lari, tangan tidak pernah bertemu.
4. mundur 16-22 FS wide: berhenti, terbawa turun sampai
   lantai bawah, menatap eskalator + papan dari bawah.
5. twist 22-27 MCU close (important, satu-satunya close +
   push-in satu-satunya 1,06): Goldman tunjuk papan panah
   lalu eskalator sebelah yang naik, Arza pindah.
6. santai 27-32 FS wide: Arza berdiri santai di eskalator
   sebelah terbawa naik sendiri sampai lantai atas.
7. payoff 32-35 MS medium: bertiga di lantai atas, Arza
   tunjuk eskalator salah sambil tertawa, Goldman jempol.
8. cta 35-38 MS medium: bertiga melambai frontal berhenti,
   eskalator bergerak di belakang, loop ke hook.
Camera distance checker: close 13% / medium 50% / wide 37%.
Face-direction gate (user 2026-12-13): muka+badan profil
ngadep arah lari/target di semua beat bergerak, frontal
hanya CTA melambai berhenti.
Sub-gerak tiap 2-3 dtk: anak tangga + chevron dua arah
bergerak terus, garis gerak lari, tangan meraih, terbawa
turun, papan berdenyut, naik santai, kilau payoff.

## Naskah narasi rencana (Rehan — BELUM direkam)
"Lari-lari, nggak sampai-sampai! Makin kencang, tetap di
sini! Diraih, nggak nyampe juga! Berhenti, malah turun lagi!
Salah eskalator, yang sebelah! Berdiri aja, sampai sendiri!
Yang bener, santai pun sampai! Jangan lupa like, subscribe,
dan komen ya."
SFX (sudah di audio-stitch.py): dengung eskalator, langkah
lari di anak tangga logam, topi berkibar, tangan meraih,
terbawa turun, ding papan arah, eskalator naik halus, ding
payoff.

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-eskalator-melawan-seg/seg1..8.mp3,
  jalankan audio-stitch.py (mux otomatis ke
  ~/workspace/episode-eskalator-melawan.mp4), audio_qc_check +
  upload_package_check pada file mux. Bila batas ucapan asli
  bergeser jauh dari WORDS rencana, retime timeline.ts +
  render ulang video track sebelum mux.
- Upload terjadwal slot 2026-12-19 19.00 WIB paket
  ~/workspace/goals/youtube-shorts-channel-monetization/hidden_files/paket-eskalator-melawan.json,
  Not made for kids, AI disclosure Yes.
- Ukur view 1/6/24/72 jam umur sama vs Koper/Gerobak Es.

## Bukti cek
- Gates engine: PASS hard=0 (FLOOR waived per shot: kaki di
  anak tangga slopeY(x)/lantai atas y2,20, audit visual di
  proof stills).
- Camera distance checker: PASS 38 dtk close 13% medium 50%
  wide 37%.
- Template fingerprint checker: PASS gerak=92% durasi=38s
  (previous 28/27/26).
- Pre-upload score gate: PASS Hook 91 Hold 88 Payoff 89
  Share 87 Platform 91 rata-rata 89,2, tepat 3 perbaikan
  naskah (anak tangga jelas turun frame 1; papan panah sejak
  hook; beat dibantu <=6 dtk tangan tidak bertemu) —
  ketiganya diterapkan di staging.
- Distinctness: Arza kuning topi biru / Amira ungu / Goldman
  biru tua+cokelat fedora; eskalator teal/hijau perak, lantai
  krem-teal, chevron merah vs hijau, papan merah/hijau;
  BW siluet topi berparuh vs sanggul gaun vs fedora+kacamata.

## Video track final 2026-12-18
Render Final720 lite chunked GH Actions run 50204527767 sukses
-> ~/workspace/episode-eskalator-melawan-video.mp4 720x1280
30fps 1140 frame 38,000 dtk video (38,000 dtk container, AAC
senyap), 0 black frame, strip 9 titik dari file final dicek
visual (~/workspace/stickman-stills/30-eskalator-melawan/strip-final.jpg)
cocok proof. Commit staging b8bd71d. Menunggu narasi Rehan
parent: jalankan audio-stitch.py -> mux otomatis
~/workspace/episode-eskalator-melawan.mp4, lalu audio_qc_check
+ upload_package_check sebelum upload terjadwal.
