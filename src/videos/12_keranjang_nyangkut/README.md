# 12 Keranjang Nyangkut di Pintu — catatan produksi (narasi final tersambung, BELUM render/upload)

Naskah stok bagian 4 (2026-12-09), dipadatkan 45 → 43 detik (rentang
42–44), 9 beat, audiens umum. Pemain Arza (kuning, dorong dari dalam
pintu) + Dira (hijau, temukan/tarik/buang tali) + Amira (ungu, tahan
cart) + tamu pelanggan 'woman' gaun merah polkadot + cloche teal
(terjebak di dalam, keluar
sesudah cart jalan). Tanpa Goldman (rotasi pemain vs 10/11).
Set grocery front sudut samping arah HATS, siang day; cart kit beroda
(sc 1,25) nyangkut diagonal di ambang pintu, tali plastik merah besar
di roda depan, bin teal arah HATS, crates foreground tepi.
CTA persis "Jangan lupa like, subscribe, dan komen ya."
Hook teks naskah: PINTUNYA TERHALANG! (papan hook fisik dihapus:
terpotong tepi kiri pada proof beat 1; hook visual = cart menghalangi
pintu + tali merah besar + caption).
Judul usulan: "Keranjangnya Nyangkut, Pintu Toko Terhalang! 🛒 #shorts"
Pertanyaan komentar pin: "Kalau pintu terhalang begini, kamu dorong
paksa atau cari penyebabnya dulu?"

## Status
- Staging + proof SELESAI. Narasi Rehan final SELESAI 2026-12-10:
  43,000 dtk, -16,53 LUFS, TP -1,86 dBTP, SFX halus sintesis lokal
  tercampur (getaran/derit/snap/roda/bin); AUDIO.voice tersambung
  (public/narasi-keranjang-nyangkut.mp3), WORDS di-retime dari ucapan
  asli, tempo 0,95-1,10 tanpa paksa >1,1. Laporan:
  ~/workspace/suara-referensi/rehan-keranjang-laporan.md.
- TIDAK render video, TIDAK upload YouTube. Berhenti sebelum
  render/upload sesuai tugas.
- Registrasi episode TIDAK butuh ubah file bersama: pola kit memakai
  env VIDEO=12_keranjang_nyangkut (remotion.config.ts alias @story),
  sama seperti 10/11. Episode 10/11 dan Kunci Toko tidak diubah.

## Beat / durasi (43 dtk)
1. nyangkut 0–3 — cart bergetar di ambang, tamu terjebak di dalam.
2. dorong 3–9 — dua dorongan Arza gagal, cart hanya bergetar, jeruk
   bergeser, tamu coba menyelinap lalu mundur (eskalasi).
3. tali 9–15 — Dira berjongkok, menunjuk tali merah melilit roda.
4. angkat 15–21 — Amira menahan cart, Arza memutar ke depan dan
   mengangkat roda depan (cart miring).
5. lepas 21–27 — Dira menarik tali meregang, terlepas ~25,5 dtk di
   kata "terlepas", cart melonjak maju, roda berputar.
6. jalan 27–32 — cart meluncur keluar ke parkir arah HATS, tamu
   keluar pintu (payoff visual mulai).
7. buang 32–37 — Dira membuang tali ke bin, menepuk tutupnya; cart
   dirapikan (payoff visual selesai sebelum moral).
8. payoff 37–40 — moral "Dorong paksa kalah oleh cari penyebabnya."
9. cta 40–43 — CTA persis + wave stagger, loop pintu bebas.

Konflik fisik bergerak/eskalasi di semua beat cerita (1–7): tidak ada
beat ragu/berbisik/berhenti; beat 8–9 moral+CTA 6 dtk.

## Kamera
CLOSE {push:1.06, sx:-0.02, sy:0.21}, CAPTION_Y 0.85, subjek solver
FS = 4 pemain + cart:0. Perbaikan proof 2026-12-10 (cek Pain):
prop:door dikeluarkan dari solver dan sy dinaikkan 0,08 -> 0,21,
sehingga kamera lebih dekat di semua beat (beat akhir tidak lagi
kecil/jauh) dan sign GROCERY asli (x=-2,3) terpotong BERSIH keluar
frame — tidak tampil sebagian. Sign tidak bisa utuh di sudut ini
tanpa mengecilkan subjek (terukur: sx/azimuth yang memasukkan sign
memotong Dira/Amira di tepi), jadi dipilih tidak menampilkan sign;
anchor set = pintu/ambang + interior + awning. Push/pull TOTAL 2:
push-in lepas 21-27 (1.06->1.12), pull-back payoff 37-40 kecil
(1.12->1.07) supaya tableau akhir tetap dekat. Beat lain
statis/pan/arc, azimuth -6..-13, elevasi 4-7.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
  Perintah: VIDEO=12_keranjang_nyangkut npx tsx --tsconfig
  src/videos/12_keranjang_nyangkut/tsconfig.json
  src/engine/check/gates.ts
- Audit kontinuitas batas beat (kode): posisi karakter Δ maks
  0,002 m di semua 8 batas (teleport jalan→buang 0,304 m ditemukan
  audit dan diperbaiki); cart Δ maks 0,016 m (fase getaran judder);
  tali Δ=0. Perpindahan pose walk/carryWalk/push/pull, reaksi
  stagger, tali terlepas 25,5 dtk pada kata "terlepas".
- Jarak/kecepatan terukur stage: Arza 5,97 m (maks 0,97 m/s), Dira
  3,36 m (0,68), Amira 2,71 m (0,41), tamu 4,39 m (1,23), cart
  6,02 m (1,19) — tidak ada sprint/teleport.
- Proof still 720×1280 tiap beat (Final720) + contact sheet warna/BW
  + hook thumbnail di ~/workspace/stickman-stills/12-keranjang-nyangkut/.
  Dicek mata sendiri (detail di laporan tugas).

## Peningkatan terukur vs upload sebelumnya (aturan user 2026-12-10)
Vs Papan Miring (58 dtk, fasad GROCERY frontal, 4 pemain, push/pull 2)
dan Kantong Belanjaan (55 dtk, 0 komentar di 990 view), dan stok
Kembalian/Label yang ditahan karena konflik moral banyak berhenti:
- Durasi 43 dtk: −15 dtk dari Papan, −12 dtk dari Kantong. MENINGKAT.
- Konflik fisik terus bergerak/eskalasi 7/7 beat cerita (vs moral
  berhenti Kembalian/Label). MENINGKAT (desain; hasil view belum
  terbukti).
- Set grocery sudut samping arah HATS siang + interior pintu terlihat
  (rotasi dari fasad frontal/BAKERY/interior counter). MENINGKAT.
- Pemain tanpa Goldman, tamu gaun merah mengubah cerita (terjebak →
  keluar). MENINGKAT rotasi.
- Push/pull 2 (sama Papan, di dalam batas maks 2). TERJAGA.
- Caption 85% di trotoar/jalan, tidak menutup subjek/cart. TERJAGA.
- Gates hard=0 warnings=0. MENINGKAT/terjaga.
- Pertanyaan komentar dua sikap spesifik. MENINGKAT di desain.
- TIDAK meningkat: sign GROCERY tidak tampil di sudut ini (di luar
  frame bersih);
  cart kit kecil relatif pemain, tali merah diperbesar.

## Cacat tersisa (jujur)
1. Narasi final + SFX sudah ada dan WORDS sudah di-retime; sinkron
   kata-gerakan terukur pas di anchor tali/terlepas/jalan/sampah
   (laporan narasi). SFX sintesis lokal, bukan vinish.dev.
2. Sign GROCERY tidak tampil (sengaja di luar frame, sy 0,21);
   bukan terpotong sebagian. Anchor set = pintu/ambang/interior.
3. Roda cart kecil; tali merah diperbesar (tiga lilitan tebal +
   ekor panjang, digeser ke depan/atas roda) supaya terbaca di
   thumbnail sebagai lilitan merah di kaki cart.
4. Tamu 'woman' gaun merah polkadot + cloche teal: warna dominan
   merah beda dari kuning/hijau/ungu, siluet BW gaun+cloche dewasa
   beda dari cap Arza, cloche anak Dira, sanggul Amira; tidak lagi
   fedora+suit mirip Goldman.

## Perbaikan pra-upload 2026-12-10
Hook/beat akhir didekatkan (sy 0,21 -> 0,06/0,03, tableau akhir dirapatkan,
cart sc 1,35), tali merah diganti ring+strip melilit roda depan (bukan
gumpalan torus), aksi jongkok/angkat/buang ditegaskan, sign jendela kanan
ditutup panel polos agar tidak terpotong mengganggu. Narasi/sinkron tetap.
Gates PASS hard=0 waived=0 warnings=0. Proof fix:
~/workspace/stickman-stills/12-keranjang-nyangkut-fix/ (key01/key09 dicek mata).
Render chunked ulang run 48463039699, commit 112d1e1. Belum upload.

## Perbaikan CLOSE nyata 2026-12-10 (cek strip Pain)
Strip fix sebelumnya masih jalan kosong dominan, karakter/keranjang
kecil, tali kecil. Kamera diganti FS -> MCU/MS per beat (hook/dorong/
tali/angkat/lepas MCU, jalan/buang MS, payoff/CTA MCU tanpa pull-back),
sy negatif menurunkan subjek, push/pull TOTAL 1 (push-in lepas saja).
Tali roda diganti 5 ring merah besar bercelah (radius 0,13, tube
0,026) + ekor, terbaca sebagai lilitan, bukan gumpalan. Tableau akhir
dirapatkan. Gates PASS hard=0 waived=0 warnings=5 (EDGE Amira 5 frame
beat jalan). Proof: ~/workspace/stickman-stills/12-keranjang-nyangkut-close5/
(beat01/03) + close3 beat08 payoff + close4 beat02. Render ulang
chunked, belum upload.

## Perbaikan hook detik pertama 2026-12-10 (cek ulang file final)
Cek ulang Pain atas file final menemukan t=0,5/1,0 masih jauh
(karakter kecil, trotoar/jalan kosong dominan, tali kecil), baru
mendekat t=2-5; proof beat01 lama ternyata sampel akhir beat 1.
Penyebab: subjek solver HOOK (Amira/Arza/Dira/cart) sebarannya lebar
di awal + push 1,08 oleh engine CREEP 2,5 menjadi zoom bertahap.
Perbaikan: beat nyangkut+dorong MCU -> ECU, HOOK_CLOSE push 1,0
(tanpa creep) sy -0,38, sx hook -0,01; posisi awal Amira
[-0,92,5,38] -> [-0,80,5,58] dan Dira [1,12,5,30] -> [1,00,5,52]
(sebaran 2,04 -> 1,80 m, akhir beat/kontinuitas tetap, jarak tempuh
tetap nyata). Subjek solver tetap HOOK, tidak ada pemain terpotong.
Cerita, durasi 43 dtk, narasi/audio, sinkron, judul/paket upload
tidak diubah. Push/pull total tetap 1 (push-in lepas).
Gates PASS hard=0 waived=0 warnings=5 (EDGE Amira 5 frame beat
jalan, sama seperti sebelumnya). Proof t=0,5/1/2/5 + transisi
f89/91, f267/273: ~/workspace/stickman-stills/12-keranjang-nyangkut-hookfix3/
dicek mata: cart+Arza+tali merah besar terbaca sejak t=0,5, trotoar
tidak dominan, caption di trotoar, distinctness warna/siluet lolos.
Status saat catatan ini ditulis: kode tersinkron dua salinan dan
ter-commit lokal di repo render; render ulang chunked + penggantian
file final BELUM dilakukan (push GitHub terblokir di sesi persiapan),
jadi ~/workspace/episode-keranjang-nyangkut.mp4 masih versi lama.
Belum upload; slot upload sore 18.05 WIB tetap menunjuk file itu,
jadi render ulang wajib selesai sebelum slot tersebut.
