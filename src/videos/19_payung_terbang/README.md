# 19 Payungnya Terbang, Arza Kehujanan! — PROOF staging (2026-12-13, BELUM narasi/render/upload)

Naskah final: ~/workspace/goals/youtube-shorts-channel-monetization/files/naskah-payung-terbang-15detik-2026-12-14.md
15 detik, 450 frame, 30fps, 6 beat x 2,5 dtk. Audiens umum, Not made for
kids, AI disclosure Yes (rencana upload). Judul: "Payungnya Terbang, Arza
Kehujanan! ☔ #shorts". Komentar: "Kamu kejar payungnya atau relakan saja?"
Cast Arza (kuning + topi biru berparuh) + Amira (ungu sanggul + gaun
polkadot) + anak kucing oranye prop. Set halte/trotoar hujan deras sore:
papan HALTE + bangku timur, genangan besar, hujan partikel rapat miring
angin, payung merah besar (kanopi kerucut 8 panel radius 0,95 + tiang +
gagang J). Adaptasi copy episode 17 Bus: bus/pemilik/Dira/jeruk/kantong
dihilangkan. Staging mengejar ke timur, kamera barat az262-285 menghadap
timur supaya wajah + payung di depan sama-sama terbaca (latar fasad
selatan HATS/NEWS/DRUGS).

## Status
- PROOF staging selesai: still 720x1280 frame tengah tiap beat
  (37/112/187/262/337/412) + contact-sheet.jpg 3x2 + contact-sheet-bw.jpg
  di ~/workspace/stickman-stills/19-payung-terbang/.
- AUDIO.voice null, BELUM narasi Rehan, BELUM render video, BELUM upload.
  WORDS 25 kata = timing rencana proporsional per beat dari naskah (beat
  nyangkut jeda hujan tanpa kata); wajib retime dari segmen suara asli.
- Render still: VIDEO=19_payung_terbang node scripts/stills.mjs
  ~/workspace/stickman-stills/19-payung-terbang 37,112,187,262,337,412

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-2,5 MCU close (important): payung merah terbalik terbang dari
   tangan Arza, Arza basah (tetesan di topi/badan) meraih luput, Amira
   kaget menunjuk. Terbaca tanpa suara.
2. kejar 2,5-5 MS medium: kejar ke timur, lompat genangan (pose bounce,
   cipratan + riak), payung utuh di atas makin jauh.
3. nyangkut 5-7,5 FS wide: payung utuh nyangkut miring di papan HALTE,
   hujan deras, keduanya berhenti basah di bawah, jeda.
4. twist 7,5-10 MS medium: anak kucing gemetar muncul dari belakang
   bangku/papan ke bawah payung, Amira menunjuk, Arza jongkok (bend).
5. payoff 10-12,5 MCU close (important): payung diturunkan jadi tenda,
   Arza+Amira+kucing berteduh bertiga, kucing tenang menghadap kamera.
6. cta 12,5-15 MS medium: bertiga di bawah payung utuh + papan HALTE,
   melambai, CTA persis naskah.
Camera distance checker: PASS 15 dtk close 33% medium 50% wide 17%
(camera-shots.json di folder stills). Push/pull 0.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=7 (SIZE nyangkut f212-224
  subjek kecil di akhir beat wide, disengaja wide). Perintah:
  VIDEO=19_payung_terbang npx tsx --tsconfig
  src/videos/19_payung_terbang/tsconfig.json src/engine/check/gates.ts
- Distinctness: kuning vs ungu tidak berbagi warna dominan; contact
  sheet BW siluet topi berparuh vs sanggul+gaun polkadot terbaca beda.
- Caption terbaca di semua still, tidak menutup wajah; foreground
  genangan di wide nyangkut ada di area caption bawah, tidak menutup
  subjek/payung.

## Fix 2026-12-13 (user tahan, perbaiki dulu)
- Kanopi payoff tidak kepotong lagi: kamera payoff push 0,92->0,74,
  sy -0,38->-0,30, payung diturunkan ke y1,78; kanopi utuh di still.
- Grip: payung payoff/cta digeser ke [0,78,1,78,7,65] supaya tiang/
  gagang J dekat tangan terangkat Arza (tetap tanpa jari, batas rig).
- Lompat genangan beneran melayang: Arza parabola y maks 0,34
  lf28-50, Amira 0,30 lf42-62 beat kejar (waiver FLOOR kejar0/kejar1
  di solids.ts, mendarat y=0).
- Kucing jalan: kaki depan ayun bergantian + bob badan saat twist/
  payoff (catWalk), tidak meluncur diam lagi.
- Gates sesudah fix: PASS hard=0 waived=40 (FLOOR lompatan)
  warnings=7 (SIZE nyangkut). Kamera PASS close 33%/medium 50%/
  wide 17%. Contact sheet + BW diperbarui, dicek visual.
- Tetap DITAHAN: belum narasi/render/upload, menunggu verdict user.

## Cacat tersisa (jujur, belum lolos final)
1. Rig tanpa genggaman jari: gagang payung payoff/cta menggantung di
   atas kepala Amira, tidak digenggam tangan Arza (pose raise di samping).
2. Kanopi payoff (close) terpotong tepi atas frame; yang terbaca sisi
   bawah tenda + tiang + gagang. Payung utuh terbaca di kejar/nyangkut/cta,
   hook ujung kanopi menyentuh tepi atas-kiri.
3. Lompat genangan memakai pose bounce (FLOOR gate melarang y posisi):
   di still tengah kejar anak terbaca berjalan di genangan + cipratan,
   bukan melayang; lompatan terbaca dari gerak bounce + splash.
4. Kucing prop sederhana tanpa langkah kaki (meluncur pelan saat muncul
   twist + masuk tenda payoff), gemetar hanya goyang kecil.
5. Kucing terlihat sangat kecil di latar jauh hook/kejar (di belakang
   bangku timur) sebelum twist.
6. WORDS/caption timing rencana, belum sinkron suara asli; SFX rencana
   naskah (angin, cipratan, hujan, meong, payung terbuka) belum dibuat.
7. Hujan partikel garis; langit golden sore tetap terang walau hujan
   deras (look kit golden, tidak ada TOD hujan/overcast).

## Kurang untuk lanjut
1. ACC proof dari Pain/user.
2. Narasi Rehan per beat via website ElevenLabs + stitch 15 dtk + retime
   WORDS dari batas ucapan asli + verifikasi audio (jeda hujan nyangkut).
3. SFX sinkron beat bila diputuskan pakai.
4. Render final + cek 5x video final sebelum upload slot 2026-12-14.

## Final 2026-12-13 (ACC user, slot 2026-12-14 08.00)
Narasi Rehan 5 segmen stitch 15,000 dtk (tempo seg1 1,25 seg2 1,0 seg3
1,08 seg4 1,17 seg5 1,25; jeda hujan nyangkut 5-7,5) + SFX angin/hujan/
cipratan/meong/pop payung, WORDS retime batas ucapan asli. Render
chunked run 49089482984, final ~/workspace/episode-payung-terbang.mp4
15,000 dtk 720x1280 30fps 450 frame, loudness -17,18 LUFS. Gate arah
muka PASS (kejar profil ke payung). Belum upload (parent).
