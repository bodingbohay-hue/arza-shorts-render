# 26 Bulannya Nyangkut di Pohon! — FINAL (2026-12-15, render lolos, belum upload)

36 detik, 1080 frame, 30fps, 8 beat. Slot rencana **2026-12-17
19.00 WIB** (Jungkat-Jungkit 17 Des 08.00 sudah terjadwal).
Audiens umum, Not made for kids, AI disclosure Yes (rencana
upload). Judul: "Bulannya Nyangkut di Pohon! 🌕 #shorts".
Deskripsi: Bulan purnama nyangkut di pohon depan toko! Arza,
Dira, Amira narik pakai tali, tangga, sapu... ternyata apa hayo?
#Arza #Animasi #CeritaKeluarga #Shorts #fyp #belajaranak
#anakanak #fyppppp
Komentar pancingan: "Kalau bulan nyangkut di pohon depan
rumahmu, kamu tarik pakai tali atau panjat sekalian?" (cron
komentar diurus parent, BELUM dibuat di tahap ini).
Cast Arza (kuning/topi biru, narik tali) + Dira (hijau, manjat
tangga) + Amira (ungu, dorong sapu) — resolver bertiga; Goldman
(biru tua+cokelat) cameo payoff/CTA saja, bukan penyelamat.
Set depan toko MALAM (custom; kit belum punya Tod night, grade
golden = lampu hangat toko + backdrop langit biru tua berbintang
di set.tsx): fasad gelap sign GROCERY menyala, jendela hangat,
awning, lampu gantung, pohon besar timur, bulan purnama raksasa
krem nyangkut ranting (simpul+pita balon di bawahnya), tangga
sandar, sapu panjang, daun jatuh, confetti payoff. Beda dari
lapangan sore 25 / toko perkakas sore 24 / dalam toko pagi 23.
Mekanik tarik-menarik benda raksasa nyangkut + reveal balon
dekorasi — bukan kejar kabur/membesar/roboh/magnet/tuas.

## Status
- STAGING/PROOF selesai 2026-12-15: stage/set/takes/timeline/
  look/solids lengkap, AUDIO.voice null (narasi Rehan BELUM
  dibuat, WORDS timing rencana), proof stills + contact sheet
  warna/BW di ~/workspace/stickman-stills/26-bulan-nyangkut/,
  proof gabungan ~/workspace/episode-bulan-nyangkut-proof.jpg.
- Render still: VIDEO=26_bulan_nyangkut node scripts/stills.mjs
  ~/workspace/stickman-stills/26-bulan-nyangkut
  60,195,345,495,645,765,915,1035
- Audio stitch siap: audio-stitch.py di folder ini (8 segmen
  Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-bulan-nyangkut-seg/ + SFX
  sintesis sinkron -> public/narasi-bulan-nyangkut.mp3 36,000
  dtk -17 LUFS). Sudah diuji: tanpa segmen berhenti rapi
  (exit 2, daftar file kurang), tidak membuat suara pengganti.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MS medium: bulan raksasa nyangkut ranting frame 1,
   Arza narik tali badan miring muka ngadep bulan. (Naskah
   menulis wide; camera checker menolak beat-1 wide — MS grup
   tetap menampilkan bulan+pohon+tali utuh, pola ep25.)
2. tarik 4-9 MS medium: Arza narik kaki selip, bulan cuma
   goyang, daun berjatuhan, Dira+Amira masuk menatap bulan.
3. tangga 9-14 MS medium: Dira manjat tangga sandar pohon
   menggapai bulan, tangga goyang, Arza tetap narik.
4. sapu 14-19 FS wide: Amira dorong bulan pakai sapu panjang,
   bulan goyang makin besar, semua muka ngadep bulan.
5. jatuh 19-24 MCU close (important, satu-satunya close +
   push-in satu-satunya 1,09): bulan lepas jatuh melayang
   pelan, tali kendur, Dira turun tangga.
6. twist 24-29 MS medium: balon mendarat empuk memantul
   squash, simpul+pita kelihatan, bertiga mendekat.
7. payoff 29-33 FS wide: balon meletus confetti, Goldman
   cameo masuk dari arah toko, semua ketawa.
8. cta 33-36 MS medium: berempat melambai frontal berhenti,
   confetti masih jatuh, loop ke hook.
Camera distance checker: close 14% / medium 61% / wide 25%
(camera-shots.json di folder stills). Push-in 1x (jatuh).
Face-direction gate (user 2026-12-13): muka+badan profil ngadep
bulan/target di semua beat bergerak (gaze = pusat bulan),
frontal hanya cheer berhenti payoff + CTA melambai berhenti.
Sub-gerak tiap 2-3 dtk: goyang bulan membesar per usaha, daun
jatuh, tangga goyang, denyut tarikan tali, dorongan sapu.

## Naskah narasi rencana (34 kata, Rehan — BELUM direkam)
"Bulannya nyangkut di pohon! Ditarik Arza, cuma goyang! Dira
manjat tangga, menggapai! Amira dorong pakai sapu! Eh,
bulannya jatuh melayang! Ternyata balon dekorasi toko! Meletus
jadi confetti! Jangan lupa like, subscribe, dan komen ya."
SFX rencana (naskah, sudah di audio-stitch.py): tali menegang
berderit, daun bergesek, tangga berderit, sapu menyapu udara,
whoosh jatuh melayang, pantulan empuk balon, letusan +
confetti, ding payoff.

## Kurang untuk render final (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-bulan-nyangkut-seg/seg1..8.mp3,
  jalankan audio-stitch.py, retime WORDS timeline.ts dari batas
  ucapan asli, sambungkan AUDIO.voice di set.tsx.
- Render final Final720 lite chunked GitHub Actions (belum
  commit/push di tahap staging ini) + QC strip +
  upload_package_check dengan video_path.
- Upload terjadwal slot 2026-12-17 19.00 WIB, judul/deskripsi
  di atas, Not made for kids, AI disclosure Yes. Komentar
  pancingan cron 19.02 WIB.
- Ukur view 1/6/24/72 jam umur sama vs Jungkat-Jungkit.

## Bukti cek (proof 2026-12-15)
- Gates engine: PASS hard=0, waived=331 (FLOOR tangga0/sapu0/
  jatuh0: Dira memang di anak tangga, kaki diaudit visual),
  warnings EDGE walk-in dari tepi frame (tarik/tangga/payoff)
  + Dira sebagian di tepi kanan beat jatuh close.
  Perintah: VIDEO=26_bulan_nyangkut npx tsx --tsconfig
  src/videos/26_bulan_nyangkut/tsconfig.json
  src/engine/check/gates.ts
- Camera distance checker: PASS 36 dtk close 14% medium 61%
  wide 25%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (fingerprint.json di folder stills, previous 25/24/23).
- Stills 720x1280 + contact sheet warna/BW dicek visual
  sendiri beberapa iterasi (foreground kosong peach ditutup
  tanah malam, bulan diperkecil r1,0->0,88 + kamera didekatkan
  biar karakter tidak kekecilan, sapu ditebalkan+diagonal,
  sign GROCERY digeser utuh, kanopi/batang digelapkan malam,
  confetti/daun diperbesar): bulan raksasa + tali terbaca
  frame 1 tanpa suara, muka profil ke bulan semua beat
  bergerak, Dira terbaca di tangga, sapu terbaca diagonal ke
  bawah bulan, bulan jatuh melayang + tali kendur terbaca,
  balon mendarat + simpul terbaca, confetti payoff kontras
  lawan malam, berempat melambai frontal CTA, caption 85%
  terbaca di jalan gelap tidak menutup aksi/wajah.
- Distinctness: Arza kuning topi biru / Dira hijau / Amira
  ungu / Goldman biru tua+cokelat tidak berbagi warna dominan,
  latar malam biru tua + bulan krem (bukan kuning Arza); BW
  siluet topi berparuh vs cloche hijau vs sanggul gaun vs
  fedora+kacamata terbaca beda.

## Final 2026-12-15
Narasi Rehan 8 segmen terunduh, md5 distinct, stitch SFX
public/narasi-bulan-nyangkut.mp3 36,000 dtk (seg8 digeser
32,65->32,45 agar CTA tidak kepotong), WORDS retime
silencedetect, AUDIO.voice tersambung. Render Final720 lite
chunked GH Actions run 49521689419 sukses ->
~/workspace/episode-bulan-nyangkut.mp4 720x1280 30fps 1080
frame 36,011 dtk, -17,18 LUFS, 0 black frame, strip 8 titik
dicek visual, upload_package_check PASS. Kredit ElevenLabs
sisa 1.573. Upload terjadwal 2026-12-17 19.00 WIB oleh parent.
