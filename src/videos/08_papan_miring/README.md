# 08 Papan yang Miring — catatan produksi

Cerita 5 "Arza dan Papan yang Miring": 58 detik total
(55 detik cerita 10 beat + beat CTA 55–58 "Jangan lupa like, subscribe, dan komen ya").

## Audiens umum/keluarga
- Situasi relatable semua umur: menyenggol papan toko, berani mengaku,
  memperbaikinya bareng. Narasi revisi ringan audiens umum, alur naskah asli.
- POV pencerita keluarga hangat. Tanpa label/tagar anak. Ending CTA.

## Kontrak staging per beat (gate)
- Exterior trotoar depan GROCERY semua beat. Papan kapur berkaki kiri pintu
  (-1.15, 5.30); rak kapur+kain samping pintu kanan (0.85, 4.55).
- Beat1-3: Arza kuning topi biru, Dira hijau, Amira ungu sanggul (Goldman
  di dalam toko, tidak tampil). Beat4-11: + Goldman biru tua/cokelat fedora.
- Papan: miring+tercoret beat1(setelah 1,8dtk)-5, tegak tercoret 6,
  bersih 7, ROTI SEGAR rapi per huruf 8, rapi 9-11. GROCERY utuh semua beat.
- Kapur+kain: rak (1-4) -> tangan Goldman (akhir 5) -> kain ke Arza +
  kapur tepi bawah papan (6) -> kain usap lalu terlipat di tepi bawah (7)
  -> kapur di tangan Arza menulis (8) -> kapur+kain tepi bawah (9-11).

## Kamera (maju-mundur total 2)
1 bruk: EWS pan kanan ikuti lari -> berhenti mendadak -> tahan
2 malu: EWS push-in pelan  <- momen maju (1)
3 bilang: EWS statis
4 maaf: menengah arc pelan (pengecualian pengakuan)
5 jujur: MS kelompok statis tiga perempat (pengecualian pemaafan)
6 lurus: EWS crane down + arc kecil -> tahan
7 hapus: EWS pan pelan ikuti usapan
8 tulis: EWS statis
9 tegak: EWS pull-back  <- momen mundur (2)
10 moral: EWS statis
11 cta: EWS statis sama persis moral

## Status
- Narasi final BELUM ADA: AUDIO.voice = null, WORDS timing sementara
  proporsional per beat, TODO retime dari ucapan asli (lihat timeline.ts).
- Stills: ~/workspace/stickman-stills/08-papan-miring/ (beat01–11 + contact sheet + BW)
- Belum render video penuh, belum push/upload.

## Hook + retensi audiens umum
- Hook <3 dtk: Arza lari (pan kamera), senggolan "bruk!" di 1,8 dtk, papan
  miring + tulisan tercoret langsung terbaca; pertanyaan retensi "berani
  mengaku atau kabur?" dijaga beat2-3 (malu, ajakan Dira), dijawab beat4
  (mengaku), payoff beat8-9 (ROTI SEGAR rapi, papan tegak, sorak).
- Proof frame per beat (Final720): beat01 f110, 02 f255, 03 f405, 04 f570,
  05 f735, 06 f915, 07 f1065, 08 f1275, 09 f1410, 10 f1620, 11 f1695.
  Dicek visual sendiri + contact sheet warna/BW: GROCERY utuh 11/11,
  distinctness warna + siluet BW lulus, tidak ada karakter tertutup total.
- Revisi cek visual Pain (2026-12-09): caption diturunkan ke 85% tinggi
  frame (CAPTION_Y di look.ts, engine default tetap 70,3% untuk video lain)
  sehingga tidak lagi menutup ROTI; framing beat4-11 diperdekat
  (CLOSE: push 1.08, sy -0.20 -> +0.02) sehingga gedung di atas GROCERY
  terpotong dan karakter membesar, GROCERY tetap utuh 11/11, dolly tetap 2.
  Proof + contact sheet warna/BW dirender ulang dan dicek 5x.
