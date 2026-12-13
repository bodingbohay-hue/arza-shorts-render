# 20 Airnya Muncrat, Lantai Toko Jadi Kolam! — PROOF staging (2026-12-13, BELUM narasi/render/upload)

38 detik, 1140 frame, 30fps, 7 beat. Audiens umum, Not made for kids,
AI disclosure Yes (rencana upload). Judul: "Airnya Muncrat, Lantai
Toko Jadi Kolam! 💦 #shorts". Komentar: "Kamu putar kerannya atau
cari sumbernya dulu?"
Cast Dira (hijau, topi kubah hijau) + Amira (ungu sanggul + gaun
polkadot) + Goldman (biru tua/cokelat, fedora, resolver — masuk beat
ember). Set workshop belakang toko pagi (custom, bukan fasad grocery
frontal, bukan halte hujan 19, bukan diner/jalanan 18): dinding
pegboard teal-abu + papan BENGKEL TOKO, jendela pagi, meja kerja,
rak perkakas, pipa dinding, keran kecil barat, selang oranye
menyusuri lantai beton ke keran utama dinding timur di balik kotak
besar, genangan kolam, ember biru + ember merah.

## Status
- PROOF staging: still 720x1280 frame tengah tiap beat + contact
  sheet warna + BW di ~/workspace/stickman-stills/20-air-muncrat/.
- AUDIO.voice null, BELUM narasi Rehan, BELUM render video, BELUM
  upload. WORDS 59 kata = timing rencana proporsional per beat;
  wajib retime dari segmen suara asli.
- Render still: VIDEO=20_air_muncrat node scripts/stills.mjs
  ~/workspace/stickman-stills/20-air-muncrat <frames>

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4,5 MCU close (important): semburan air besar selang,
   ember biru melayang berputar, lantai genang, Dira+Amira kaget.
   Terbaca tanpa suara.
2. keran 4,5-10 MS medium: Dira memutar roda keran barat, semburan
   tak berhenti malah membesar, Amira menampung ember.
3. ember 10-15,5 FS wide: ember tumpah, ujung selang berputar
   menyemprot ke mana-mana, lantai jadi kolam, Goldman masuk barat.
4. kejar 15,5-21,5 MS medium: Amira+Dira+Goldman mengikuti selang
   oranye ke timur mencari sumber (muka+badan arah gerak).
5. twist 21,5-26 MCU close (important): kotak digeser, keran utama
   merah dinding timur ketemu, Amira menunjuk, Goldman eureka.
6. payoff 26-30,5 FS wide: Goldman menutup keran utama, semburan
   berhenti, Dira menyapu genangan, ember merah terisi.
7. cta 30,5-38 MS medium: moral + CTA persis, bertiga melambai.
Camera distance checker: close 24% / medium 50% / wide 26%
(camera-shots.json di folder stills). Push/pull 0.
Face-direction gate (user 2026-12-13): semua gerak view side dir =
arah jalan, gaze target di depan; muka ke kamera hanya berhenti
(moral/CTA).

## Naskah rencana (59 kata, belum narasi)
"Airnya muncrat! Lantai toko jadi kolam! Dira memutar keran, tapi
airnya tak mau berhenti! Embernya tumpah, selangnya berputar
menyemprot ke mana-mana! Amira mengikuti selangnya, mencari sumber
airnya! Ternyata keran utamanya tersembunyi di balik kotak! Goldman
menutupnya. Semburan berhenti, lantai disapu, ember terisi! Kalau
air tak berhenti, cari sumbernya, jangan cuma lawan semburannya.
Jangan lupa like, subscribe, dan komen ya."

## Kurang untuk lanjut
1. ACC proof dari Pain/user.
2. Narasi Rehan per beat via website ElevenLabs + stitch 38 dtk +
   retime WORDS dari batas ucapan asli + verifikasi audio.
3. SFX sinkron beat (semburan, ember jatuh, roda keran, sapu) bila
   diputuskan pakai.
4. Render final + cek 5x video final sebelum upload.

## Bukti cek (proof 2026-12-13)
- Gates engine: PASS hard=0 waived=0 warnings=0. Perintah:
  VIDEO=20_air_muncrat npx tsx --tsconfig
  src/videos/20_air_muncrat/tsconfig.json src/engine/check/gates.ts
- Camera distance checker: PASS 38 dtk close 24% medium 50% wide 26%.
- Stills 720x1280 f67/217/382/547/740/905/1080 + contact-sheet.jpg
  + contact-sheet-bw.jpg di ~/workspace/stickman-stills/20-air-muncrat/.
- Distinctness: Dira hijau vs Amira ungu vs Goldman biru tua/cokelat
  tidak berbagi warna dominan; BW siluet topi kubah vs sanggul+gaun
  vs fedora terbaca beda.
- Face direction: kejar/ember/keran/payoff gerak profil ke arah
  jalan/target; muka kamera hanya moral/CTA berhenti.
- Caption terbaca semua still, tidak menutup wajah.

## Cacat tersisa (jujur, belum lolos final)
1. Rig tanpa genggaman jari: tangan Dira/Goldman dekat roda keran
   tapi tidak menggenggam; sapu payoff melayang di samping Dira.
2. Twist close: Goldman di tepi kiri frame (eureka sebagian
   terpotong), roda keran utama sebagian tertutup kotak sampai
   kotak geser penuh akhir beat.
3. Payoff/CTA wide-medium: pita dinding atas kosong cukup besar,
   subjek di paruh bawah frame.
4. WORDS/caption timing rencana, belum sinkron suara asli; SFX
   belum dibuat.

## FINAL render 2026-12-13
- Narasi Rehan 8 segmen stitch beat 0-4/4-9/9-14/14-19/19-24/24-28/
  28-33/33-38; seg8 moral+CTA tempo 1,25x mulai 32,32 (CTA 35,4-37,85
  sinkron wave). SFX sintetis: semburan air 0-28,3 berhenti mendadak,
  selang whoosh 14-19, keran derit, ember clank+cipratan, sapu swish.
  AUDIO.voice narasi-air-muncrat.mp3 38,000 dtk. WORDS 46 kata retime
  batas ucapan asli.
- Amira kejar diperketat: gaze lurus timur setinggi mata z sama badan
  ke kotak/keran utama (profil penuh ke target).
- Render chunked GitHub Actions run 49091098497 commit 157a110.
  Final ~/workspace/episode-air-muncrat.mp4 38,000 dtk 720x1280 30fps
  1140 frame ~15 MB, loudness -16,54 LUFS TP -4,55 dBTP.
  Strip ~/workspace/episode-air-muncrat-strip.jpg dicek visual.
- Gates PASS hard=0 warnings=0. Belum upload.
