# 31 Kipasnya Meniup Semua! — video track (2026-12-18)

36 detik, 1080 frame, 30fps, 8 beat x 4,5 dtk. Slot
**2026-12-20 08.00 WIB**. Audiens umum, Not made for kids,
AI disclosure Yes.
Judul: "Kipasnya Meniup Semua! 🌀 #shorts". Deskripsi:
Kipas anginnya meniup semua sampai topi Arza terbang! Amira
bisa menghentikannya pakai cara apa? #Arza #Animasi
#CeritaKeluarga #Shorts #fyp #belajaranak #anakanak
#fyppppp
Komentar pancingan: "Kipas meniup kertasmu begini, kamu
matikan kipasnya atau tangkap kertasnya dulu?" (cron
runonce `arza-bait-kipas-meniup-2026-12-20` 2026-12-20
08.02 WIB, sudah terpasang parent).
Cast Arza (kuning/topi biru) + Amira (ungu, resolver: putar
arah kipas ke jendela). Dira/Goldman tidak tampil (variasi
pemain).
Set ruang tamu siang dinding biru muda (custom): jendela
kanan terbuka + gorden berkibar sejak hook, kipas berdiri
besar kiri sangkar navy baling-baling koral berputar,
garis angin putih + kertas beterbangan, meja + tumpukan
kertas, kursi bergeser, sofa teal latar, bantal lantai.
Beda dari mall 30 / teras sore 28 / dalam toko pagi 27.
Mekanik angin kipas: benda ringan beterbangan, badan
condong melawan angin, resolver memutar arah kipas (bukan
mematikan paksa).

## Status
- STAGING/PROOF 2026-12-18: stage/set/takes/timeline/look/
  solids lengkap, AUDIO.voice null (narasi Rehan BELUM
  dibuat, WORDS timing rencana timeline-rencana), proof
  stills + contact sheet warna/BW di
  ~/workspace/stickman-stills/31-kipas-meniup/.
- Render still: VIDEO=31_kipas_meniup node
  scripts/stills.mjs ~/workspace/stickman-stills/31-kipas-meniup
  0,60,180,330,480,630,735,885,1005
- Audio stitch siap: audio-stitch.py di folder ini (8
  segmen Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-kipas-meniup-seg/ +
  SFX sintesis + music bed pad + dengung kipas terus
  berjalan -> public/narasi-kipas-meniup.mp3 36,000 dtk
  loudnorm -14 LUFS; otomatis mux
  ~/workspace/episode-kipas-meniup-video.mp4 ->
  ~/workspace/episode-kipas-meniup.mp4 bila video track
  ada). Dummy QC PASS di draf hidden_files (parent).
- Rig limit jujur: topi Arza nempel di rig dan tidak bisa
  dilepas (blob penutup dicoba di proof, hasilnya jamur
  rambut, dibuang); topi prop biru besar terbang lalu
  mendarat di kepala menyatu jadi cap rig, cap rig tetap
  terlihat selama topi terbang.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4,5 MS medium: kipas besar berputar, Arza
   condong melawan angin, kertas sudah beterbangan frame 1,
   Amira pegang kursi, jendela kanan terlihat.
2. kertas 4,5-9 FS wide: kertas berputar mengelilingi
   ruangan, Arza lompat menangkap, kertas nempel di wajah.
3. topi 9-13,5 MS medium: topi biru terbang ke kanan,
   Arza lari mengejar, topi berputar di atas jendela.
4. tahan 13,5-18 FS wide: Amira menahan kursi bergeser,
   Arza pegang tepi meja.
5. twist 18-22,5 MCU close (important, satu-satunya close
   + push-in): Amira jalan ke kipas, memutar kepalanya
   menghadap jendela, garis angin berbelok keluar.
6. sejuk 22,5-27 FS wide: angin sepoi keluar, topi turun
   pelan mendarat tepat di kepala Arza, kilau payoff.
7. payoff 27-31,5 MS medium: duduk santai di bantal,
   sejuk, jempol.
8. cta 31,5-36 MS medium: melambai frontal berhenti,
   kertas terakhir melintas pelan, loop ke hook.
Camera distance checker: close 12% / medium 50% / wide 38%.
Face-direction gate (user 2026-12-13): muka+badan ngadep
target/arah gerak di beat bergerak, frontal hanya CTA.
Sub-gerak tiap 2-3 dtk: baling-baling + garis angin +
kertas beterbangan terus, gorden berkibar, kursi bergeser,
kepala kipas berputar, topi turun, kilau mendarat.

## Naskah narasi rencana (Rehan — BELUM direkam)
"Kipasnya kencang, semua kertas terbang! Arza lompat,
kertas nempel di wajah! Topi biru Arza ikut terbang jauh!
Amira menahan kursi yang bergeser! Amira putar kipas ke
jendela! Anginnya keluar, topi turun pelan! Sekarang
sejuk, semua duduk santai lagi! Jangan lupa like,
subscribe, dan komen ya."
SFX (sudah di audio-stitch.py): dengung kipas, kertas
berkibar, lompat, topi meluncur, kursi bergeser, klik
putar kipas, angin sepoi, ding payoff.

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-kipas-meniup-seg/seg1..8.mp3,
  jalankan audio-stitch.py (mux otomatis ke
  ~/workspace/episode-kipas-meniup.mp4), audio_qc_check +
  upload_package_check pada file mux. Bila batas ucapan
  asli bergeser jauh dari WORDS rencana, retime
  timeline.ts + render ulang video track sebelum mux.
- Upload terjadwal slot 2026-12-20 08.00 WIB paket
  ~/workspace/goals/youtube-shorts-channel-monetization/hidden_files/paket-kipas-meniup.json,
  Not made for kids, AI disclosure Yes. Bait cron sudah
  terpasang 08.02, jangan buat lagi.
- Ukur view 1/6/24/72 jam umur sama vs episode sebelumnya.

## Bukti cek
- Gates engine: PASS hard=0 (FLOOR waived shot kertas:
  Arza melompat menangkap kertas; warn EDGE twist 3 frame
  muka Arza di tepi saat close Amira+kipas).
- Camera distance checker: PASS 36 dtk close 12% medium
  50% wide 38%.
- Caption readability checker ref 21 pada timeline.ts
  staging asli: PASS (cue 1-3 kata, kata pertama 0,12 dtk,
  jeda kosong maks ~1,9 dtk, CTA di 8 kata terakhir).
- Template fingerprint checker: PASS gerak=88% durasi=36s.
- Pre-upload score gate: PASS Hook 89 Hold 86 Payoff 88
  Share 85 Platform 90 rata-rata 87,6, tepat 3 perbaikan
  naskah (frame 1 kertas beterbangan + badan condong; topi
  berputar di atas jendela; jendela sejak hook) — ketiganya
  diterapkan di staging.
- Distinctness: Arza kuning topi biru / Amira ungu sanggul
  gaun; dinding biru muda, kipas navy+koral, kertas/garis
  angin putih; BW siluet topi berparuh vs sanggul+gaun
  (contact sheet BW di folder stills).

## Video track final 2026-12-18
Render Final720 lite chunked GH Actions run 50253631434 sukses
-> ~/workspace/episode-kipas-meniup-video.mp4 720x1280
30fps 1080 frame 36,000 dtk video (36,011 dtk container, AAC
senyap), 0 black frame, strip 9 titik dari file final dicek
visual (~/workspace/stickman-stills/31-kipas-meniup/strip-final.jpg)
cocok proof. Commit staging bf6b9d4, branch
ep31-kipas-meniup. Menunggu narasi Rehan parent: segmen ke
~/workspace/suara-referensi/rehan-kipas-meniup-seg/seg1..8.mp3
lalu jalankan audio-stitch.py -> mux otomatis
~/workspace/episode-kipas-meniup.mp4, lalu audio_qc_check
+ upload_package_check sebelum upload terjadwal.
