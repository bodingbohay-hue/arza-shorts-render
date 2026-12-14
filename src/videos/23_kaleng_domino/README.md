# 23 Satu Kaleng Jatuh, Semua Ikut Roboh! — FINAL narasi+SFX (2026-12-14, render chunked, BELUM upload)

36 detik, 1080 frame, 30fps, 8 beat. Slot rencana 2026-12-16 08.00
WIB, user ACC produksi 2026-12-14 pagi via WhatsApp. Audiens umum,
Not made for kids, AI disclosure Yes (rencana upload). Judul: "Satu
Kaleng Jatuh, Semua Ikut Roboh! 🥫 #shorts". Komentar: "Kaleng roboh
berantai begini, kamu tangkap yang pertama atau biarin sampai
berhenti?" (cron komentar runonce 2026-12-16 08.02 WIB:
arza-komentar-kaleng-domino).
Cast Arza (kuning, topi biru) + Goldman (biru tua fedora, BUKAN
penolong: dia yang menyenggol kaleng pertama) — resolver berdua
menyusun piramida. Rotasi dari Adonan (Dira+Amira).
Set dalam toko pagi lorong kaleng (custom interior, beda dari bakery
sore 22/taman 21/workshop 20/halte 19): dinding mint, papan TOKO
PAGI, rak dinding kaleng statis, counter panjang tengah (menara
kaleng barat, barisan 13 kaleng domino warna-warni, kaleng raksasa
RAKSASA display timur), lampu gantung, krat + karung ujung lorong.
Mekanik reaksi berantai domino barat->timur, bukan kejar benda kabur
(Payung/Bola), bukan muncrat (Air), bukan membesar (Adonan).

## Status
- PROOF staging: still 720x1280 frame tengah tiap beat + contact
  sheet warna + BW di ~/workspace/stickman-stills/23-kaleng-domino/.
- AUDIO.voice = narasi-kaleng-domino.mp3: narasi Rehan 8 segmen
  stitch tempo asli ke beat 36,000 dtk + SFX kaleng domino sinkron
  (meluncur, dentang berantai makin cepat, gelinding, tangkapan,
  hening kaleng terakhir bersandar, susun piramida, ding payoff),
  -17,57 LUFS. WORDS 45 kata retime dari batas ucapan asli.
- Render still: VIDEO=23_kaleng_domino node scripts/stills.mjs
  ~/workspace/stickman-stills/23-kaleng-domino 60,180,330,495,645,795,930,1035

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MCU close (important): menara kaleng setinggi Goldman
   miring frame 1, kaleng atas meluncur jatuh, Arza menatap ke atas.
2. senggol 4-8 MS medium: Goldman mundur menyenggol counter,
   barisan pertama tumbang berurutan, Goldman menoleh ke robohan.
3. lorong 8-14 FS wide: robohan merambat sepanjang counter, kaleng
   bergelinding di lantai, Arza berlari sejajar muka ngadep robohan.
4. tangkap 14-19 MS medium: Arza melompat menangkap satu kaleng,
   barisan belakang tetap roboh melewati dia.
5. twist 19-24 MCU close (important): kaleng terakhir berhenti
   miring bersandar kaleng raksasa, berdua menahan napas menatap.
6. susun 24-29 FS wide: kaleng disusun ulang jadi piramida 5-4-3-1
   di tengah counter, berdua bergerak menghadap piramida.
7. payoff 29-33 MS medium: piramida utuh, kaleng raksasa jadi
   puncak, berdua berhenti tersenyum.
8. cta 33-36 MS medium: melambai frontal berhenti, piramida samping.
Camera distance checker: close 25% / medium 44% / wide 31%
(camera-shots.json di folder stills). Push/pull 0 (stabil).
Face-direction gate (user 2026-12-13): gerak/menatap profil dir ke
robohan/kaleng terakhir/piramida, gaze muka robohan; frontal hanya
payoff akhir/CTA berhenti. Tanpa walk front.

## Naskah narasi (45 kata, belum narasi)
"Satu kaleng jatuh... semua ikut roboh! Kesenggol sedikit, langsung
berantai! Robohannya jalan terus sepanjang toko! Ditangkap satu...
yang lain tetap jalan! Eh, berhenti! Bersandar di kaleng raksasa!
Disusun ulang jadi piramida rapi! Roboh berantai, jadinya malah
lebih rapi! Jangan lupa like, subscribe, dan komen ya."

## Kurang untuk lanjut
1. Narasi Rehan per beat via website ElevenLabs + stitch 36 dtk +
   SFX (kaleng meluncur, dentang domino makin cepat, gelinding,
   tangkapan, hening kaleng terakhir, susun, ding) + retime WORDS
   dari batas ucapan asli + verifikasi audio, sambungkan
   AUDIO.voice = narasi-kaleng-domino.mp3.
2. Render final + cek 5x video final + upload package check dengan
   video_path sebelum upload slot 2026-12-16 08.00 WIB.

## Bukti cek (proof 2026-12-14)
- Gates engine: PASS hard=0 waived=39 warnings=0 (waiver FLOOR
  tangkap0 = lompatan tangkap Arza parabola lf16-58, pola sama 22).
  Perintah: VIDEO=23_kaleng_domino npx tsx --tsconfig
  src/videos/23_kaleng_domino/tsconfig.json src/engine/check/gates.ts
- Camera distance checker: PASS 36 dtk close 25% medium 44% wide 31%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (fingerprint.json di folder stills + salinan hidden_files/
  fingerprints/kaleng-domino.json, previous 22/21/20).
- Upload package checker: PASS paket tayang lengkap (tanpa
  video_path; upload-package.json di folder stills).
- Stills 720x1280 f60/180/330/495/645/795/930/1035 + contact-sheet
  warna + BW dicek visual sendiri (3x iterasi framing/caption/prop):
  menara miring + kaleng meluncur terbaca hook, robohan berantai
  terbaca senggol->lorong, tangkapan + gelinding lantai terbaca,
  kaleng raksasa RAKSASA terbaca twist, piramida 5-4-3-1 + raksasa
  puncak terbaca payoff, papan TOKO PAGI utuh beat wide/medium,
  karakter tidak kepotong, caption terbaca tidak menutup aksi/wajah
  dan tidak menyeberang batas segmen.
- Distinctness: Arza kuning topi biru vs Goldman biru tua fedora
  paling tinggi tidak berbagi warna dominan; BW siluet topi paruh
  kecil vs fedora + apron terbaca beda.

## Final render (2026-12-14)
- Render chunked GitHub Actions run 49202005746 (Final720, lite,
  1080 frame) success; file final ~/workspace/episode-kaleng-domino.mp4
  720x1280, 30fps, 1080 frame, 36,011 dtk, -17,58 LUFS, tanpa black frame.
- QC final 5x sendiri: strip 9 titik (frame 1 hook menara kaleng,
  tiap beat, payoff piramida+raksasa puncak, CTA frontal melambai),
  caption sinkron kata di semua titik cek, arah muka profil ke
  robohan saat gerak + frontal hanya payoff/CTA berhenti, kamera
  close/medium/wide bervariasi, distinctness warna+BW Arza kuning
  topi biru vs Goldman biru tua fedora lolos.
- Upload package checker dengan video_path: PASS.
- BELUM upload: siap upload terjadwal 2026-12-16 08.00 WIB judul
  "Satu Kaleng Jatuh, Semua Ikut Roboh! 🥫 #shorts", audiens umum,
  Not made for kids, AI disclosure Yes; komentar pancingan cron
  arza-komentar-kaleng-domino 2026-12-16 08.02 WIB.
