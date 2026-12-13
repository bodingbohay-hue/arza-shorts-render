# 17 Kantong Tertinggal, Busnya Sudah Datang — PROOF staging DIPERBAIKI (2026-12-12 malam, BELUM narasi/render/upload)

Naskah stok 2026-12-09 bagian 2 verbatim (cerita/judul/hook tidak diubah).
Judul: "Kantongnya Tertinggal, Busnya Sudah Mau Jalan! 🚌 #shorts".
Teks hook: "BUSNYA MAU JALAN!". Pertanyaan komentar pin: "Kalau lihat
barang tertinggal, kamu kejar pemiliknya atau titipkan ke petugas?"
Audiens umum/keluarga. Pemain Arza (kuning + topi biru berparuh), Dira
(hijau + cloche hijau), Amira (ungu sanggul + gaun polkadot), pemilik
kantong tamu 'woman' gaun merah bata dominan + cloche teal (beda dari
kuning/hijau/ungu/biru tua; Goldman tidak tampil). Set halte sisi jalan
golden + gerimis ringan: bangku halte + tanda HALTE BUS, bus kota
teal/krem besar tanpa merek di lane curb (pintu geser terbuka sisi
trotoar, lampu menyala beat panggil, pintu menutup + bus berangkat beat
payoff), backdrop fasad sisi jauh (RADIO SHOP/DINER/BOOKS), genangan.
Beda set/warna dominan dari Kucing (fasad BAKERY pink/krem golden sore).

## Status
- PROOF staging selesai: still 720x1280 tiap beat + contact sheet
  warna/BW + hook thumbnail 180x320 & 90x160 di
  ~/workspace/stickman-stills/17-kantong-tertinggal-bus/.
  Frame: beat01 f30, beat02 f215, beat03 f390, beat04 f510, beat05 f720,
  beat06 f915, beat07 f1095, beat08 f1215, beat09 f1335.
- BELUM narasi Rehan (AUDIO.voice null), BELUM render final, BELUM
  upload. WORDS 81 kata = timing rencana proporsional per beat dari teks
  naskah; wajib retime dari segmen suara asli sebelum render.
- Registrasi episode tidak mengubah file bersama: env
  VIDEO=17_kantong_tertinggal_bus (remotion.config.ts alias @story).

## Beat / durasi (46 dtk, 9 beat)
1. hook 0-3 — MCU close: kantong penuh di bangku halte foreground, Arza
   menunjuk kaget, bus teal besar di belakang.
2. naik 3-8 — MS medium arc kantong->pintu: pemilik naik bus, tangan
   kosong terlihat di pintu terbuka.
3. angkat 8-14 — MCU close tracking: Arza angkat kantong dua tangan,
   lari tersendat (sweat), Dira mengejar lane sisi jalan.
4. bantu 14-20 — MS medium tracking: Dira pegang sisi kantong, lari
   seimbang lebih cepat, Amira mengikuti.
5. panggil 20-26 — FS wide: Amira lari ke depan pintu, melambai +
   berteriak (talk), lampu bus menyala, pemilik kaget di pintu.
6. kembali 26-32 — MS medium: pemilik turun, kantong kembali ke
   tangannya dari Arza-Dira.
7. jeruk 32-38 — MCU close: pemilik memberi tiga jeruk satu-satu
   (talk), tiap anak memegang jeruk.
8. berangkat 38-43 — FS wide pull-back SATU-SATUNYA: pemilik naik lagi,
   pintu menutup, bus berangkat, bertiga melambai memegang jeruk.
9. cta 43-46 — MS medium loop cut komposisi halte: bangku kosong,
   bertiga memegang jeruk, CTA persis "Jangan lupa like, subscribe, dan
   komen ya."

## Kamera (aturan user 2026-12-11: variasikan wide/medium/close)
Checker kit tools/camera_distance_check.py: PASS 46 dtk; close 33%,
medium 43%, wide 24% (close hanya hook/angkat/jeruk important=true,
tidak ada run >15 dtk). Input: camera-shots.json di folder stills.
Push/pull TOTAL 1: pull-back berangkat push 1,00->0,84. Azimuth diagonal
104-138, elevasi 6-8, caption 85%.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=51 (EDGE Amira wajah
  terpotong tepi frame hook f0-88 + naik f90-98, non-subject).
  Perintah: VIDEO=17_kantong_tertinggal_bus npx tsx --tsconfig
  src/videos/17_kantong_tertinggal_bus/tsconfig.json
  src/engine/check/gates.ts
- Anti-template batch check_stock_fingerprints.py: episode Bus PASS
  (gerak 83%, durasi 46 dtk). Batch keseluruhan exit 1 karena episode
  lama Kantong Belanjaan Sobek FAIL (1) + Papan Miring FAIL (4), bukan
  Bus.
- Audit kontinuitas batas beat: posisi semua orang Δ=0,000 m di semua
  batas kecuali CTA loop cut (Arza 5,056 m, Dira 5,951 m, Amira 4,454 m,
  pemilik keluar frame, bus sudah pergi — disengaja sesuai loop naskah).
  Kantong Δ maks 0,005 m antar beat (selain CTA). Kecepatan maks tanpa
  batas beat: Arza 0,73 m/s, Dira 0,89 m/s, Amira 0,80 m/s, pemilik
  8,13 m/s hanya karena ikut bus berangkat di dalam bus.
- Distinctness: warna dominan kuning/hijau/ungu/merah bata tidak ada
  yang berbagi; contact sheet BW siluet cap berparuh vs cloche vs
  sanggul+gaun vs dewasa gaun+cloche terbaca beda.

## Cacat tersisa (jujur, belum lolos final)
1. Hook: pintu kini terbaca, tapi Dira di tepi kiri frame hook
   (EDGE f0-40, non-subject) dan wajah pemilik sebagian tertutup
   kantong di still hook.
2. Angkat: bangku halte foreground besar kiri bawah + Amira di tepi
   kanan frame still; wajah Arza/Dira profil samping terbaca.
3. Rig kit tanpa genggaman jari: jeruk melayang di samping pinggang
   dekat tangan menggantung, bukan digenggam; kantong di depan/di
   antara anak, bukan dipegang dua sisi persis.
4. Trotoar bawah frame berkurang tapi masih ada di wide
   (panggil/berangkat) sebagai area caption 85%; jam jalan terpotong
   tepi atas frame panggil.
5. EDGE warning sisa: dira hook f0-40 + woman bantu f522-570
   (non-subject).
6. WORDS/caption timing rencana, belum sinkron suara asli; SFX naskah
   (rem bus, klakson, bus menjauh) belum dibuat.
7. Sopir hanya siluet prop di dalam bus, tidak terlihat jelas; Amira
   melambai ke arah pintu/sopir secara umum.
8. CTA loop cut teleport anak kembali ke halte (disengaja loop naskah,
   bukan kontinuitas jalan pulang).


## Perbaikan cacat proof (user 2026-12-12: "Tahan Bus, perbaiki dulu cacatnya")
1. Pintu bus hook: bus digeser ke timur (pusat x1,6, pintu x-1,45) +
   subjek kamera hook kini arza+bag+woman+prop:door az128 + interior
   pintu terang berbingkai oranye + panel pintu geser lebih lebar.
   Pintu terbaca jelas sejak frame hook.
2. Anak dari belakang: view 'side' dir -1 dipaksa untuk pelari
   angkat/bantu/panggil (kamera koridor timur az114-132; azimuth
   selatan >136 masuk bangunan selatan, CAMIN). Wajah profil samping
   terbaca di ketiga beat.
3. Jeruk di dada: posisi jeruk digeser ke samping pinggang
   (offset -0,22/-0,27, y0,46) + pose sesudah menerima idle (tangan
   menggantung di samping jeruk), bukan carry di perut/dada.
4. Trotoar wide: elevasi panggil/berangkat 8/7 -> 3, sy -0,24;
   cta el4 sy-0,22. Area trotoar kosong bawah frame berkurang.
- Gates sesudah perbaikan: PASS hard=0 waived=0 warnings=48
  (sebelum 51; sisa EDGE dira hook f0-40 + woman bantu f522-570,
  non-subject).
- Camera distance: PASS 46 dtk close 33% medium 43% wide 24%.
- Anti-template batch: Bus PASS gerak 83% 46 dtk (batch exit 1 hanya
  karena Kantong Sobek + Papan lama FAIL, bukan Bus).
- Contact sheet/stills/hook thumbnail dibuat ulang dari frame yang
  sama, dicek visual sendiri.

## Kurang untuk lanjut (target slot 2026-12-13 08.00 WIB)
1. ACC proof dari Pain/user.
2. Narasi Rehan 9 segmen via website ElevenLabs + stitch 46 dtk +
   retime WORDS dari batas ucapan asli + verifikasi audio.
3. SFX rem/klakson/bus menjauh sinkron beat (bila diputuskan pakai).
4. Render final chunked + cek 5x video final (visual, sinkron
   gerakan-suara-caption-kamera, caption, distinctness) sebelum upload.
5. Paket upload: judul, deskripsi, hashtag, AI disclosure, pertanyaan
   komentar pin.

## Perbaikan kedua (user 2026-12-12 20:26 WIB: "Tahan lagi, perbaiki dulu")
1. Wajah pemilik hook: jalur pemilik digeser ke lane selatan
   ([2,0,7,95]->[0,9,8,3]) keluar sumbu kamera-kantong; wajah terbaca
   di kanan kantong pada still hook.
2. Dira tepi kiri hook: Dira hook kini [1,75,7,6] di tengah frame
   penuh; naik rute selatan->timur x4,6->utara->barat mengelilingi
   bangku (tidak menembus solid bangku).
3. Bangku foreground: bangku dipendekkan 2,05->1,55 m, pusat digeser
   timur x3,25; solid LOGIC disesuaikan [2,475..4,025].
4. Amira tepi kanan angkat: Amira lane selatan trailing, subjek
   kamera bantu memuat amira; wajah/badan penuh di still angkat.
5. Jeruk melayang: pose sesudah menerima 'palm' (telapak terbuka),
   jeruk di depan dada di atas tangan (offset +0,18, y0,46; Amira
   y0,40). Terbaca dipegang, bukan melayang di pinggang.
6. Kantong dua sisi: kantong bantu/panggil digeser ke depan badan
   anak (carryMid min-0,15, z tengah-0,35, y0,29) menutup torso
   Arza; angkat kantong di belakang bahu Arza (isi terbaca).
7. Trotoar wide + jam kepotong: StreetClock dicabut dari set episode
   ini; panggil push 1,3 sy-0,18 (awning/jam foreground hilang),
   berangkat sy-0,36. Trotoar bawah tetap ada sebagai area caption.
- Gates: PASS hard=0 waived=0 warnings=26 (sebelum 48; sisa EDGE
  woman bantu f520-570 non-subject).
- Camera distance: PASS 46 dtk close 33% medium 43% wide 24%.
- Anti-template batch: Bus PASS gerak 83% 46 dtk (batch FAIL hanya
  Kantong Sobek + Papan lama).
- Contact sheet/stills/hook thumbnail dibuat ulang, dicek visual.

## Cacat yang tidak bisa diperbaiki karena batas rig (jujur)
- Rig tanpa jari/genggaman: jeruk menempel di depan dada di atas
  telapak, bukan digenggam jari; kantong tidak dipegang dua sisi
  persis (tangan carry di belakang kantong, tidak terlihat memegang
  sisi kantong Dira).
- Kantong angkat terbaca di belakang bahu Arza, bukan di dua tangan
  di depan perut (pose carryWalk side-view tangan tidak mencapai
  posisi kantong yang terbaca di frame).
- Trotoar bawah wide berangkat masih besar (area caption 85% +
  pull-back satu-satunya); mengurangi lagi memotong bus/kaki.
- WORDS/caption timing rencana, SFX belum dibuat, sopir siluet,
  CTA loop cut teleport — sama seperti sebelumnya.
