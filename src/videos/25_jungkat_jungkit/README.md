# 25 Jungkat-Jungkitnya Nggak Mau Turun! — FINAL (2026-12-14, siap upload terjadwal)

36 detik, 1080 frame, 30fps, 8 beat. Slot rencana 2026-12-17 08.00
WIB. Audiens umum, Not made for kids, AI disclosure Yes (rencana
upload). Judul: "Jungkat-Jungkitnya Nggak Mau Turun! ⚖️ #shorts".
Komentar: "Kamu di posisi Arza, teriak minta turun atau lompat
sekalian?" (cron komentar diurus parent, BELUM dibuat di tahap ini).
Cast Arza (kuning/topi biru, ujung kiri) + Amira (ungu, ujung
kanan, resolver geser ke tengah) — Goldman TIDAK tampil; rotasi
dari Magnet (Dira+Goldman) dan Kaleng Domino (Arza+Goldman).
Set lapangan sore keemasan (custom, beda dari depan toko perkakas
sore 24/dalam toko pagi 23/bakery sore 22/taman siang 21): rumput
bergaris, petak tanah, pagar kayu papan LAPANGAN, pohon
kiri-kanan, bukit + matahari sore, jungkat-jungkit kayu besar
(papan 3,3 m titik tumpu tengah, kursi merah/biru + pegangan),
tumpukan karung pasir timur.
Mekanik keseimbangan tuas: papan miring ekstrem, karung pasir
naik papan, berbalik, goyang makin cepat, geser ke tengah =
seimbang — bukan kejar benda kabur (Payung/Bola), bukan muncrat
(Air), bukan membesar (Adonan), bukan roboh berantai (Kaleng),
bukan tarikan magnet (Magnet).

## Status
- FINAL: narasi Rehan 8 segmen di-stitch tempo asli + SFX sinkron
  (derit papan, karung pasir thud, goyang, geser, knock seimbang,
  ding payoff), public/narasi-jungkat-jungkit.mp3 36,000 dtk
  -17,0 LUFS, WORDS 35 kata retime batas ucapan asli, AUDIO.voice
  tersambung. Render chunked GitHub Actions run 49299773712
  (Final720 lite 1080 frame) success; file final
  ~/workspace/episode-jungkat-jungkit.mp4 720x1280 36,011 dtk
  -17,01 LUFS, QC strip 9 titik + upload_package_check video_path
  PASS. Upload terjadwal + cron komentar diurus parent.
- Still proof + contact sheet warna/BW di
  ~/workspace/stickman-stills/25-jungkat-jungkit/.
- Render still: VIDEO=25_jungkat_jungkit node scripts/stills.mjs
  ~/workspace/stickman-stills/25-jungkat-jungkit
  0,60,195,345,495,645,750,795,930,1035 (contact sheet pakai
  60,195,345,495,645,750,930,1035; 750 = main sedang miring,
  795 tengah beat pas mendatar)

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MS medium: papan miring ekstrem frame 1, Arza
   terangkat tinggi ujung kiri memegang pegangan, Amira ujung
   kanan bawah menatap Arza. (Naskah menulis wide; camera checker
   menolak beat-1 wide — MS grup tetap menampilkan papan miring
   utuh, lihat takes.ts.)
2. karung 4-9 MS medium: Amira menyeret karung pasir dari tanah
   naik ke ujung papannya, papan mulai bergerak, Arza menatap
   ke bawah.
3. balik 9-14 MS medium: papan berbalik miring, Arza meluncur
   turun, Amira terangkat tinggi, saling menatap.
4. goyang 14-19 FS wide: papan bergoyang naik-turun makin cepat,
   karung bergeser di ujung, berdua berpegangan.
5. twist 19-24 MCU close (important, satu-satunya close): Amira
   bergeser duduk mendekati tengah, goyangan melambat, papan
   berhenti seimbang mendatar.
6. main 24-29 FS wide: naik-turun bergantian pelan teratur,
   karung penyeimbang di ujung Amira.
7. payoff 29-33 MS medium: berhenti seimbang mendatar, tersenyum
   saling menatap.
8. cta 33-36 MS medium: melambai frontal berhenti, papan
   mendatar.
Camera distance checker: close 14% / medium 58% / wide 28%
(camera-shots.json di folder stills). Push/pull 0 (stabil).
Face-direction gate (user 2026-12-13): duduk profil muka+badan
menghadap lawan main/papan sepanjang beat bergerak; frontal
hanya CTA berhenti. Tanpa walk front.

## Naskah narasi rencana (35 kata, Rehan — BELUM direkam)
"Arza terangkat, nggak bisa turun! Amira tambah karung pasir!
Eh, sekarang Amira yang naik! Papannya goyang terus! Digeser ke
tengah... seimbang! Sekarang naik-turunnya bergantian! Seimbang
itu soal posisi! Jangan lupa like, subscribe, dan komen ya."
SFX rencana (naskah): derit kayu papan, seretan karung pasir,
whoosh papan berbalik, goyangan berderit makin cepat, hening
saat seimbang, naik-turun ritmis pelan, ding payoff.

## Kurang untuk lanjut (parent)
- Narasi Rehan 8 segmen website ElevenLabs + stitch + SFX,
  retime WORDS dari batas ucapan asli, sambungkan AUDIO.voice.
- Render final + QC strip + upload_package_check dengan
  video_path.
- Upload terjadwal slot 2026-12-17 08.00 WIB, judul/deskripsi
  sesuai paket, Not made for kids, AI disclosure Yes. Komentar
  pancingan cron 08.02 WIB.

## Bukti cek (proof 2026-12-14)
- Gates engine: PASS hard=0 waived=0 warnings=0. Perintah:
  VIDEO=25_jungkat_jungkit npx tsx --tsconfig
  src/videos/25_jungkat_jungkit/tsconfig.json src/engine/check/gates.ts
- Camera distance checker: PASS 36 dtk close 14% medium 58% wide 28%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (fingerprint.json di folder stills + salinan hidden_files/
  fingerprints/jungkat-jungkit.json, previous 24/23/22).
- Upload package checker: PASS paket tayang lengkap (tanpa
  video_path; upload-package.json di folder stills, slot
  2026-12-17 08:00, uploads_that_day=1).
- Stills 720x1280 + contact-sheet warna + BW dicek visual sendiri
  3x iterasi (karung diperkecil/digeser ke depan papan agar tidak
  menutup Amira + tidak kepotong tepi payoff/cta, papan LAPANGAN
  digeser agar terbaca, az twist dikecilkan + pegangan Amira
  digeser agar tidak menyeberang wajah saat geser ke tengah,
  wave Amira dimajukan): papan miring ekstrem + Arza terangkat
  terbaca frame 1 tanpa suara, karung pasir terbaca di tanah
  lalu di ujung papan, papan berbalik terbaca, goyang miring
  terbaca wide, Amira dekat tengah terbaca close twist, papan
  mendatar seimbang terbaca payoff, melambai frontal CTA,
  karakter tidak kepotong, caption terbaca tidak menutup
  aksi/wajah dan tidak menyeberang segmen.
- Distinctness: Arza kuning topi biru berparuh vs Amira ungu
  sanggul gaun polkadot tidak berbagi warna dominan; BW siluet
  topi berparuh vs sanggul + gaun terbaca beda.
