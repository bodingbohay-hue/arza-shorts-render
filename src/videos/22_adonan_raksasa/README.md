# 22 Adonannya Mengembang Jadi Raksasa! — FINAL render (2026-12-14, BELUM upload)

36 detik, 1080 frame, 30fps, 8 beat. Slot rencana 2026-12-15 19.00
WIB, user sudah ACC naskah. Audiens umum, Not made for kids, AI
disclosure Yes (rencana upload). Judul: "Adonannya Mengembang Jadi
Raksasa! 🍞 #shorts". Komentar: "Adonan mengembang sebesar ini, kamu
potong-potong atau tunggu berhenti dulu?"
Cast Dira (hijau, topi kubah hijau, barat) + Amira (ungu sanggul +
gaun polkadot, timur) SAJA, TANPA Goldman — resolver berdua.
Set depan BAKERY sore golden (custom, beda dari workshop 20/taman
21/halte 19): fasad krem-terracotta, papan BAKERY, awning garis
merah-krem, jendela display roti, pintu kaca timur, meja adonan
tengah (mangkuk + label RAGI x2), oven display trotoar timur, bangku
loyang + karung tepung barat, kursi + keranjang roti, trotoar ubin.
Mekanik benda membesar di tempat (blob adonan skala membesar),
bukan kejar benda kabur.

## Status
- PROOF staging: still 720x1280 frame tengah tiap beat + contact
  sheet warna + BW di ~/workspace/stickman-stills/22-adonan-raksasa/.
- AUDIO.voice narasi-adonan-raksasa.mp3 36,000 dtk: narasi Rehan
  8 segmen stitch tempo asli (mulai segmen digeser pola 20/21) +
  SFX derit adonan/sendok jatuh/kursi bergeser/potong/desis
  tekan/loyang/ding. WORDS 42 kata retime batas ucapan asli.
  Render chunked run 49197579799 sukses, final
  ~/workspace/episode-adonan-raksasa.mp4 720x1280 30fps 1080
  frame, loudness -17,56 LUFS TP -6,21. Upload package check
  PASS. BELUM upload; slot 2026-12-15 19.00 WIB, komentar
  pancingan cron 19.02 WIB.
- Render still: VIDEO=22_adonan_raksasa node scripts/stills.mjs
  ~/workspace/stickman-stills/22-adonan-raksasa 60,180,315,465,615,765,900,1020

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MCU close (important): bola adonan sebesar kepala di
   mangkuk mengembang melewati tepi mangkuk frame 1, Dira mundur
   kaget menatap adonan. Terbaca tanpa suara.
2. tumbuh 4-8 MS medium: adonan meluber ke meja mendorong sendok
   kayu jatuh, Amira menahan mangkuk menghadap adonan.
3. dorong 8-13 FS wide: adonan sebesar meja mendorong kursi +
   keranjang roti bergeser, Dira+Amira melompat mundur menghadap
   adonan, fasad BAKERY terbaca.
4. potong 13-18 MS medium: Amira memotong sepotong kecil (pisau),
   potongannya ikut mengembang jadi roti mini di talenan.
5. twist 18-23 MCU close (important): Dira menunjuk label RAGI x2,
   lalu menekan adonan pelan (palm), adonan gepeng berhenti naik.
6. bagi 23-28 FS wide: adonan menyusut dibagi jadi roti kecil di
   3 loyang berjajar, Dira+Amira menyusun menghadap loyang.
7. payoff 28-32 MS medium: loyang roti mini matang keemasan,
   masing-masing memegang satu, tersenyum berhenti frontal.
8. cta 32-36 MS medium: melambai frontal berhenti, loyang di
   samping meja.
Camera distance checker: close 25% / medium 47% / wide 28%
(camera-shots.json di folder stills). Push/pull 0 (stabil).
Face-direction gate (user 2026-12-13): gerak/menatap profil dir ke
adonan/potongan/label/loyang, gaze target; frontal hanya payoff/CTA
berhenti. Tanpa walk front.

## Naskah rencana (42 kata, belum narasi)
"Adonannya mengembang... makin besar! Mangkuknya sudah tidak muat
lagi! Mejanya sampai terdorong adonan! Dipotong sedikit... eh, ikut
mengembang! Ternyata raginya dobel! Ditekan pelan, berhentinya...
Dibagi-bagi jadi roti kecil semua! Satu adonan raksasa, rotinya jadi
banyak! Jangan lupa like, subscribe, dan komen ya."

## Kurang untuk lanjut
1. ACC proof dari Pain/user.
2. Narasi Rehan per beat via website ElevenLabs + stitch 36 dtk +
   retime WORDS dari batas ucapan asli + verifikasi audio.
3. SFX sinkron beat bila diputuskan pakai (adonan berderit, sendok
   jatuh, kursi bergeser, potong, tekan + desis berhenti, loyang,
   ding matang).
4. Render final + cek 5x video final sebelum upload slot
   2026-12-15 19.00 WIB + komentar pertanyaan langsung setelah tayang.

## Bukti cek (proof 2026-12-14)
- Gates engine: PASS hard=0 waived=74 warnings=0 (waiver FLOOR
  dorong0 = lompatan mundur parabola lf10-50, pola sama 21).
  Perintah: VIDEO=22_adonan_raksasa npx tsx --tsconfig
  src/videos/22_adonan_raksasa/tsconfig.json src/engine/check/gates.ts
- Camera distance checker: PASS 36 dtk close 25% medium 47% wide 28%.
- Template fingerprint checker: PASS gerak=89% durasi=36s
  (fingerprint.json di folder stills, previous 21/20/19).
- Stills 720x1280 f60/180/315/465/615/765/900/1020 +
  contact-sheet.jpg 4x2 + contact-sheet-bw.jpg dicek visual sendiri
  (2x iterasi framing/prop): adonan terbaca membesar hook->dorong,
  papan BAKERY utuh semua beat, karakter tidak kepotong, arah muka
  profil ke adonan dan frontal hanya payoff/CTA, caption terbaca
  tidak menutup aksi/wajah.
- Distinctness: Dira hijau vs Amira ungu tidak berbagi warna
  dominan; BW siluet topi kubah vs sanggul+gaun terbaca beda.

## Cacat tersisa (jujur, belum lolos final)
1. Rig tanpa genggaman jari: pisau potong melayang dekat tangan
   Amira, roti payoff di samping tangan bukan digenggam, palm Dira
   menyentuh tepi blob bukan menekan dari atas.
2. Label RAGI x2 terbaca di tumbuh/potong/bagi, tapi di still twist
   sebagian tertutup kepala Dira (denyut label + point tetap terbaca).
3. Loyang bagi masih samar di still tengah (roti mini pucat di depan
   blob yang menyusut); payoff keemasan jelas.
4. Pita trotoar depan bawah frame cukup besar (zona caption);
   subjek wide dorong kecil tapi adonan sebesar meja dominan.
5. WORDS/caption timing rencana, belum sinkron suara asli; SFX
   belum dibuat.
