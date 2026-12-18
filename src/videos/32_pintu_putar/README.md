# 32 Terjebak di Pintu Putar! — video track (2026-12-18)

38 detik, 1140 frame, 30fps, 8 beat. Slot **2026-12-20 19.00
WIB**. Audiens umum, Not made for kids, AI disclosure Yes.
Judul: "Terjebak di Pintu Putar! 🚪 #shorts". Deskripsi: Arza
terjebak muter-muter di pintu putar! Goldman bisa
mengeluarkannya pakai cara apa? #Arza #Animasi
#CeritaKeluarga #Shorts #fyp #belajaranak #anakanak
#fyppppp
Komentar pancingan: "Terjebak pintu putar begini, kamu dorong
lebih kencang atau jalan pelan mengikuti?" (cron runonce
`arza-bait-pintu-putar-2026-12-20` 2026-12-20 19.02 WIB,
akun muspik999@gmail.com saja).
Cast Arza (kuning/topi biru, terjebak muter) + Goldman (biru
tua/cokelat fedora, resolver: masuk kompartemen sebelah,
dorong pelan seirama). Dira/Amira tidak tampil (variasi
pemain).
Set pintu masuk mall sore hangat (custom): drum pintu putar
kaca besar tengah-kiri (kanopi koral, rangka navy, lengkung
kaca timur+barat, celah keluar selatan menghadap kamera +
celah utara ke cahaya oranye luar, 4 sayap kaca berputar
tepi koral + bar dorong), fasad kaca + pita tanda koral,
lantai kotak krem-koral, papan direktori + pot tanaman +
lampu gantung bulat. Beda dari dalam mall eskalator 30 /
halaman siang 29 / teras sore 28.
Mekanik rotasi terjebak: muter-muter di kompartemen kaca,
tiap lewat celah keluar selalu kelewatan — bukan gesekan/
tekanan isi/bayangan/eskalator salah arah/tiupan kipas.
Naskah lama 36 dtk/157 karakter direvisi 2026-12-18: segmen
2-3 kata gagal gate caption 21 (jeda kosong >2,0 dtk),
narasi diperpanjang total 228 karakter, durasi 38 dtk.

## Status
- STAGING/PROOF 2026-12-18: stage/set/takes/timeline/look/
  solids lengkap, AUDIO.voice null (narasi Rehan BELUM dibuat,
  WORDS timing rencana per beat), proof stills + contact sheet
  warna/BW di ~/workspace/stickman-stills/32-pintu-putar/.
- Render still: VIDEO=32_pintu_putar node
  scripts/stills.mjs ~/workspace/stickman-stills/32-pintu-putar
  0,60,210,360,510,660,810,945,1080
- Audio stitch siap: audio-stitch.py di folder ini (8 segmen
  Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-pintu-putar-seg/ + SFX
  sintesis + music bed pad terus berjalan ->
  public/narasi-pintu-putar.mp3 38,000 dtk loudnorm -14 LUFS;
  otomatis mux ~/workspace/episode-pintu-putar-video.mp4 ->
  ~/workspace/episode-pintu-putar.mp4 bila video track ada).
  Diuji segmen dummy: stitch 38,000 dtk, audio QC PASS
  -14,3 LUFS TP -2,6 dBTP tanpa dead air.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4,5 MS medium: drum pintu putar besar utuh frame 1,
   Arza di dalam sisi depan dekat celah keluar terbawa muter
   lewat celah, tangan menempel panel, Goldman menunggu kanan.
2. muter 4,5-9,5 MS medium -> FS wide pull-back: putaran
   makin kencang, Arza kelewatan celah lagi, garis gerak
   melingkar, keringatan. (Checker menolak medium berurutan
   >15 dtk.)
3. ikut 9,5-14,5 MS medium: Goldman melangkah masuk
   kompartemen sebelah (theta-pi/2) lewat celah selatan
   t~11,8, berdua muter bersebelahan sisi kaca saling menatap.
4. pelan 14,5-19,5 FS wide: Goldman isyarat pelan, berdua
   dorong panel pelan seirama, putaran melambat teratur.
5. irama 19,5-24,5 MCU close (important, satu-satunya close +
   push-in satu-satunya 1,06): kaki Arza langkah kecil
   mengikuti putaran pelan, celah keluar mendekat di depannya.
6. keluar 24,5-29,5 FS wide: Arza keluar mulus pas celah
   (theta=12pi di 24,5), pintu muter pelan terus, Goldman
   menyusul keluar seperempat putaran berikutnya.
7. payoff 29,5-34 MS medium: berdua bebas, Arza tunjuk pintu
   tertawa, pintu berderit muter pelan teratur, Goldman jempol.
8. cta 34-38 MS medium: berdua melambai frontal berhenti di
   depan pintu putar, loop ke hook Arza berputar.
Camera distance checker: close 13% / medium 54% / wide 33%.
Face-direction gate (user 2026-12-13): di dalam drum
view:'auto' rig, muka+badan mengikuti arah tangen putaran
(profil melintas, frontal mendekat kamera, punggung
menjauh), Goldman di luar profil ngadep pintu, frontal hanya
CTA melambai berhenti.
Sub-gerak tiap 2-3 dtk: sayap kaca muter terus, Arza lewat
celah tiap putaran, garis gerak melingkar, tangan menempel
panel, Goldman masuk, isyarat pelan, langkah kecil irama,
keluar bergantian, derit payoff.

## Naskah narasi rencana (Rehan — BELUM direkam)
"Terjebak di pintu putar! Muter terus, kelewatan lagi!
Goldman ikut muter di sebelah! Dorong pelan-pelan aja! Ikuti
putarannya, celahnya dekat! Keluar juga, akhirnya bebas!
Pelan-pelan, baru keluar! Jangan lupa like, subscribe, dan
komen ya."
SFX (sudah di audio-stitch.py): derit + desis pintu putar,
langkah di drum, panel didorong, ketuk kaca, putaran
melambat, ding celah keluar, langkah mulus, ding payoff.

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-pintu-putar-seg/seg1..8.mp3,
  jalankan audio-stitch.py (mux otomatis ke
  ~/workspace/episode-pintu-putar.mp4), audio_qc_check +
  upload_package_check pada file mux. Bila batas ucapan asli
  bergeser jauh dari WORDS rencana, retime timeline.ts +
  render ulang video track sebelum mux.
- Upload terjadwal slot 2026-12-20 19.00 WIB paket
  ~/workspace/goals/youtube-shorts-channel-monetization/hidden_files/paket-pintu-putar.json,
  Not made for kids, AI disclosure Yes.
- Ukur view 1/6/24/72 jam umur sama vs Eskalator/Gerobak Es.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
- Camera distance checker: PASS 38 dtk close 13% medium 54%
  wide 33%.
- Caption readability checker (gate 21, --require-cta): PASS
  (cue 1-3 kata, jeda kosong maks 1,95 dtk, kata pertama
  0,12 dtk).
- Template fingerprint checker: PASS gerak=89% durasi=38s
  (previous 30/29/28; ep31 kipas paralel belum masuk
  fingerprint, resolver goldman beda dari 29 dira).
- Pre-upload score gate: PASS Hook 90 Hold 88 Payoff 88
  Share 87 Platform 91 rata-rata 88,8, tepat 3 perbaikan
  naskah (frame 1 sudah berputar Arza sisi depan; beat ikut
  Goldman kompartemen sebelah saling menatap; celah keluar +
  rangka drum kontras sejak hook) — ketiganya diterapkan di
  staging.
- Distinctness: Arza kuning topi biru / Goldman biru
  tua+cokelat fedora; drum kaca biru pucat rangka navy tepi
  koral, lantai krem-koral; BW siluet topi berparuh vs
  fedora+kacamata.

## Video track final 2026-12-18
Render Final720 lite chunked GH Actions run 50249881965
(branch ep32-pintu-putar) sukses -> ~/workspace/
episode-pintu-putar-video.mp4 720x1280 30fps 1140 frame
38,000 dtk video (38,000 dtk container, AAC senyap), 0 black
frame, strip 9 titik dari file final dicek visual
(~/workspace/stickman-stills/32-pintu-putar/strip-final.jpg)
cocok proof. Commit staging 1614c15 di branch
ep32-pintu-putar (belum merge main, hindari konflik ep31
paralel). Menunggu narasi Rehan parent: jalankan
audio-stitch.py -> mux otomatis ~/workspace/
episode-pintu-putar.mp4, lalu audio_qc_check +
upload_package_check sebelum upload terjadwal.
