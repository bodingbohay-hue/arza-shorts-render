# 13 Uang Menempel di Tangan Arza — catatan produksi (staging/proof + narasi final, BELUM render/upload)

Naskah stok bagian 1 revisi anti-template 2026-12-10, 44 detik, 9 beat,
audiens umum. Pemain Arza (kuning) + Amira (ungu) saja, TANPA Goldman
(Arza-Amira menyelesaikan sendiri). Komedi fisik eskalasi: uang
menempel di jari -> lengan baju -> dua lembar terungkap -> dahi ->
dipisah tepi struk -> melayang ditangkap -> kelebihan ke nampan ->
kembalian pas -> telapak bersih (loop).
Judul usulan: "Uangnya Menempel, Makin Dilepas Makin Kacau! 💸 #shorts"
Teks hook: UANGNYA MENEMPEL!
Pertanyaan komentar pin: "Pernah dapat uang menempel begini, kamu
pisahkan pakai apa?"
CTA persis "Jangan lupa like, subscribe, dan komen ya."

## Status
- Folder BARU 13_uang_menempel (proof lama 10 tidak dipakai).
- Staging + proof still Final720 + contact sheet warna/BW + hook
  thumbnail: ~/workspace/stickman-stills/13-uang-menempel/
- TIDAK generate suara (AUDIO.voice null; WORDS timeline = estimasi
  per beat untuk caption/proof, retiming wajib dari ucapan asli),
  TIDAK render video, TIDAK upload.
- Registrasi tanpa ubah file bersama: env VIDEO=13_uang_menempel.

## Beat / durasi (44 dtk)
1. menempel 0–3 — lembar terangkat dari telapak, menempel di jari.
2. kibas 3–8 — dikibaskan, uang pindah ke lengan baju.
3. tarik 8–14 — Amira tarik tepi, ternyata dua lembar menempel.
4. tiup 14–20 — ditiup, terbang, menempel di dahi; Amira menahan tawa.
5. struk 20–26 — push-in satu-satunya; tepi struk memisahkan lembar.
6. lepas 26–32 — lembar melayang turun, ditangkap dua tangan.
7. hitung 32–38 — kelebihan ke nampan kasir, jumlah pas.
8. payoff 38–41 — kembalian pas + koin di telapak, struk rapi di ledge.
9. cta 41–44 — telapak bersih (kembalian masuk saku), CTA + wave stagger.

## Set / kamera
Interior grocery counter kit (counter+register+jendela depan
backdrop, pendant hangat, tod indoor), kamera dari utara interior
az 164–176 (subjek sisi kasir counter), MS CLOSE
{push:1.08, sx:-0.02, sy:-0.04}, CAPTION_Y 0.85.
MS bukan FS: kamera FS dua anak di interior menembus dinding/rak
(terukur gates CAMIN pada posisi awal). Push/pull TOTAL 1
(push-in struk 1.08->1.16). Beat lain statis/pan/arc, elevasi 6–9.
Uang dua lembar besar polos hijau 0,36x0,22 tanpa nominal, selalu
menghadap kamera; struk asal tangan Amira, berakhir rapi di ledge;
nampan di ledge rendah ujung counter (counter top 1,05 di atas
kepala anak skala 0,64).

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
  VIDEO=13_uang_menempel npx tsx --tsconfig
  src/videos/13_uang_menempel/tsconfig.json src/engine/check/gates.ts
- Audit kontinuitas batas beat (kode): Δ karakter+prop maks 0,003 m
  di 8 batas; Δ per frame maks 0,032 m (tidak ada teleport).
- Pemain tiap beat terverifikasi kode: arza+amira saja.
- Contact sheet warna + BW + hook thumbnail dicek visual sendiri.

## Cacat jujur (cek visual proof sendiri)
- Counter kit asli di barat luar frame kamera aisle; anchor counter
  yang terbaca adalah prop meja kasir + register yang dibangun di
  set.tsx di belakang subjek (bukan counter kit bawaan).
- Uang sangat besar (komedi): di beat lepas menutup sebagian badan;
  di dahi menutup topi Arza (mata tetap terlihat).
- Tangan rig tidak menggenggam: uang/struk menempel mengikuti
  permukaan badan/tangan secara posisi, bukan grip jari.
- Nampan di beat hitung sebagian tertutup Amira; lembar kelebihan
  di nampan baru jelas terlihat di beat payoff.
- Basket foreground hanya masuk tepi bawah beat hitung/payoff.
- Azimuth terbatas 164-176 (aisle interior sempit); variasi kamera
  lewat pan/arc/push-in + elevasi 6-9, bukan sudut lebar.

## Narasi final (stitch 2026-12-10)
- Rehan 9 segmen terverifikasi isi/order (faster-whisper), stitch tepat
  44,000 dtk, -16,53 LUFS, tempo maks 1,10, SFX sintetis lokal.
  Final `~/workspace/suara-referensi/rehan-uang-menempel-final.mp3`, disalin ke
  `code/public/narasi-uang-menempel.mp3`, AUDIO.voice tersambung, WORDS
  di-retime dari ucapan asli. Laporan:
  `~/workspace/suara-referensi/rehan-uang-menempel-laporan.md`.
  Kredit ElevenLabs tersisa 5.262. BELUM render/upload — cek Pain dulu.
