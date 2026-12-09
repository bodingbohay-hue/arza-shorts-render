# 14 Label Harga Nempel di Punggung Dira — staging/proof + narasi final (BELUM render/upload)

Naskah stok bagian 3 revisi anti-template 2026-12-10: 42 detik, 9 beat,
audiens umum. Struktur lama (ragu → mengaku ke Goldman) dibuang; sekarang
komedi kejar-kejaran: label terbang nempel di punggung Dira, pembeli
menunjuk, Arza mengejar, Dira berputar, label dilepas Arza dan kembali ke
rak. Goldman TIDAK tampil. Proof lama 11_label_harga GUGUR, folder ini baru.
Pemain: Arza kuning + topi biru, Dira hijau + topi hijau, pembeli tamu
'woman' gaun merah bata polkadot + cloche teal + keranjang belanja rig.
Dominan beda semua (kuning/hijau/merah bata); siluet BW: cap Arza, cloche
anak Dira, gaun+cloche dewasa pembeli.
Set fasad BAKERY pagi day (clock 07.30), rak display roti, label besar
"10"/"12", crates roti foreground tepi. Catatan jujur warna kit: fasad
render oranye + sign biru + awning teal/krem + panel bawah pink (lookPal
meremap pink/krem townData) — sama seperti proof 11, bukan pink/krem mentah.
CTA persis "Jangan lupa like, subscribe, dan komen ya."
Hook teks naskah: LABELNYA NEMPEL! Judul: "Label Harga Nempel di
Punggung Dira! 🏷️ #shorts". Pertanyaan komentar pin: "Pernah ada stiker
nempel di baju tanpa sadar? Cerita dong."

## Status
- Staging + proof SELESAI. Narasi BELUM ADA (AUDIO.voice=null, tugas
  staging/proof tanpa suara); WORDS timing sementara proporsional per
  beat, wajib retime dari ucapan asli + SFX (kertas melayang/nempel,
  perekat terlepas) sebelum render.
- TIDAK render video, TIDAK upload. Registrasi tanpa ubah file bersama:
  env VIDEO=14_label_nempel (alias @story), pola sama 10/11/12.

## Beat / durasi (42 dtk)
1. nempel 0–3 — label goyang, terbang lf18–36, mendarat di sisi punggung
   kiri Dira ~1,2 dtk (kata "nempel"); Dira lewat tidak sadar.
2. tunjuk 3–8 — Dira jalan santai, pembeli menunjuk label, pan mengikuti.
3. kejar 8–13 — Arza mengejar sambil melambai, tracking samping; pembeli
   minggir ke depan agar Dira lewat.
4. putar 13–19 — Dira berputar-putar (langkah melingkar + think/lookSide),
   label mengorbit badannya, kamera statis medium.
5. rakkosong 19–25 — pembeli tunjuk rak kosong lalu punggung Dira (arc
   kecil); rombongan jalan balik ke rak (kontinuitas ke lepas/pasang).
6. lepas 25–31 — Dira berhenti, Arza melepas label perlahan lf45–110 utuh.
7. pasang 31–36 — label kembali ke slot rak + tekan rata; pembeli
   mengambil roti itu ke keranjangnya.
8. payoff 36–39 — pull-back satu-satunya sangat kecil, tableau tetap
   dekat, Dira memeriksa punggungnya, moral "Nempel diam-diam, bikin
   bingung."
9. cta 39–42 — CTA persis + wave stagger; loop label kuat di rak,
   punggung Dira bersih (berlawanan hook).

Konflik fisik bergerak 7/7 beat cerita (terbang/jalan/tunjuk/kejar/
putar/balik/lepas/pasang); tidak ada beat ragu/berbisik/mengaku.

## Kamera (diperbaiki setelah GAGAL cek Pain 2026-12-10)
Keluhan Pain: subjek terlalu kecil, jalan kosong ~40% frame, sign BAKERY
terpotong, payoff/CTA terlalu jauh. Perbaikan: solver FS = 3 pemain SAJA
(prop:rack + sign keluar solver di SEMUA beat; rak tetap terlihat di
belakang klaster), staging dirapatkan (span klaster maks ~1,6 m, z lebih
dekat fasad), CLOSE {push:1.00, sx:0.05, sy:0.17}, azimuth diagonal
−14..−8, elevasi rendah 4–5. Sign BAKERY TIDAK tampil sama sekali di
semua beat (keluar bersih di atas frame, bukan terpotong sebagian).
Label 12 diperkecil sedikit (0,50×0,38) supaya utuh di dalam frame tiap
beat. Perbaikan sisa cacat proof 2026-12-10 (beat 1–2 label terpotong
tepi kiri + wajah Dira sebagian tertutup): label diturunkan ke
punggung/torso (pusat y 0,60→0,41, tepi atas di bawah mulut Dira) +
offset kiri dirapatkan −0,26→−0,21 (orbit putar 0,27→0,22, gaze ikut),
framing beat 1–2 digeser kanan sx 0,05→0,11 lalu taper ke 0,05 lewat
pan kejar. Push tetap 1,00 — subjek/payoff TIDAK mengecil (payoff/CTA
framing persis semula). Push/pull TOTAL tetap 1: pull-back payoff
sangat kecil 1,00→0,97, payoff/CTA tetap dekat. Caption 85%.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
  VIDEO=14_label_nempel npx tsx --tsconfig
  src/videos/14_label_nempel/tsconfig.json src/engine/check/gates.ts
- Audit kontinuitas batas beat (kode): Δ posisi pemain 0,000 m di semua
  8 batas; label Δ ≤0,017 m (orbit putar diselaraskan ke posisi punggung).
- Jarak/kecepatan terukur: Dira 4,23 m (maks 0,55 m/s), Arza 1,82 m
  (0,28), pembeli 2,20 m (0,55) — tidak ada sprint/teleport; perpindahan
  pose walk/carryWalk, reaksi stagger 8–16 frame.
- Proof still 720×1280 tiap beat (Final720): nempel f70, tunjuk f125,
  kejar f330, putar f470, rakkosong f660, lepas f840, pasang f1045,
  payoff f1145, cta f1225 di ~/workspace/stickman-stills/14-label-nempel/
  + contact-sheet.jpg + contact-sheet-bw.jpg + hook-thumbnail
  180×320/90×160. Dicek mata sendiri (detail laporan tugas).
- Label besar di sisi punggung/torso Dira terbaca penuh utuh dalam
  frame beat 1–6 (termasuk cek frame awal f40/f90, bukan cuma proof
  f70/f125); wajah Dira terbaca (mata+mulut di atas tepi label),
  kepala/topi/lengan/kaki tidak tertutup (rig selalu menghadap kamera,
  label digeser ke tepi torso — bukan punggung murni, lihat cacat).
- Caption 85% di trotoar/strip jalan bawah, tidak menutup subjek/label.
- Cek visual sendiri contact-sheet + BW + hook 180×320: subjek besar
  tiap beat (anak ~22–28% tinggi frame, pembeli ~32–38%), label 12 utuh
  terbaca beat 1–6 + payoff/CTA (beat pasang label di slot sebagian di
  belakang pembeli yang mengambil roti), jalan kosong tinggal strip
  bawah ~8–17% (sebelumnya ~40%), sign BAKERY tidak tampil sama sekali,
  payoff/CTA dekat. Distinctness: dominan kuning/hijau/merah bata beda;
  BW siluet cap anak vs cloche+gaun dewasa beda.

## Peningkatan terukur (aturan user 2026-12-10, urutan #2)
Vs Papan Miring (58 dtk) / Kantong (55 dtk) dan proof 11 gugur:
- Durasi 42 dtk; konflik fisik bergerak 7/7 beat cerita (11 lama: 24%
  beat ragu/bisik berhenti). MENINGKAT.
- Subjek/label jauh lebih besar dari proof 11 dan dari proof 14 versi
  gagal (rak+sign keluar solver, klaster rapat); hook label "12" utuh
  terbaca thumbnail. MENINGKAT.
- Push/pull total 1. MENINGKAT/terjaga. Gates hard=0 warnings=0
  (11 lama warnings=2). MENINGKAT.
- Set BAKERY pagi (rotasi dari grocery/Kerjang sudut HATS), pemain
  tanpa Goldman + tamu merah bata berperan mengubah cerita. MENINGKAT.
- TIDAK meningkat: warna fasad render bukan pink/krem mentah (batas
  palet kit); sign BAKERY tidak tampil sama sekali (sengaja, supaya tidak
  terpotong); label di sisi punggung, bukan punggung murni (batas rig).

## Cacat tersisa (jujur)
1. Narasi/SFX belum ada; sinkron suara-caption-gerakan belum final.
2. Sign BAKERY tidak tampil sama sekali (keluar frame bersih semua
   beat) — pilihan perbaikan agar tidak terpotong; konteks toko roti
   terbaca dari rak + label ROTI + awning.
3. Label menempel di sisi punggung kiri Dira, bukan tengah punggung:
   rig kit selalu menghadap kamera; posisi ini yang membuat label
   terbaca tanpa menutup siluet. Beat putar label mengorbit badan.
4. Warna fasad/awning render oranye/teal, bukan pink/krem townData.
5. Label 10 di rak terpotong tepi kiri pada payoff/CTA (set dressing;
   label 12 utuh terbaca). Beat pasang label 12 di slot sebagian
   tertutup pembeli yang mengambil roti.

## Narasi final (stitch 2026-12-10)
- Rehan 9 segmen terverifikasi isi/order (faster-whisper), stitch tepat
  42,000 dtk, -16,54 LUFS, tempo maks 1,10, SFX sintetis lokal.
  Final `~/workspace/suara-referensi/rehan-label-nempel-final.mp3`, disalin ke
  `code/public/narasi-label-nempel.mp3`, AUDIO.voice tersambung, WORDS
  di-retime dari ucapan asli. Laporan:
  `~/workspace/suara-referensi/rehan-label-nempel-laporan.md`.
  Kredit ElevenLabs tersisa 5.262. BELUM render/upload — cek Pain dulu.
