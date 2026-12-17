# 27 Lantainya Licin, Arza Meluncur Terus! — VIDEO TRACK SIAP MUX (2026-12-17)

36 detik, 1080 frame, 30fps, 8 beat. Slot **2026-12-18
08.00 WIB** (ACC user). Audiens umum, Not made for kids, AI
disclosure Yes. Judul: "Lantainya Licin, Arza Meluncur
Terus! 🧹 #shorts". Deskripsi: Lantai toko baru dipel, Arza
meluncur nggak bisa berhenti! Dira bisa ngerem dia pakai apa?
#Arza #Animasi #CeritaKeluarga #Shorts #fyp #belajaranak
#anakanak #fyppppp
Komentar pancingan: "Kamu kepeleset lantai licin begini,
pegangan rak atau duduk sekalian?" (cron runonce
arza-bait-lantai-licin-2026-12-18, 2026-12-18 08.02 WIB,
akun muspik999@gmail.com, pin bila bisa).
Cast Arza (kuning/topi biru, meluncur) + Dira (hijau,
resolver hampar keset) saja; Goldman/Amira tidak tampil.
Set dalam toko pagi (custom): dinding peach, papan TOKO
SERBA ADA, lantai keramik cyan mengkilap habis dipel (kilau
putih diagonal + genangan + papan LICIN!), tepi kering utara
matte, rak barang timur goyang, ember pel terbalik,
tumpukan keset/kardus barat. Beda dari depan toko malam 26 /
lapangan sore 25 / toko perkakas sore 24 / lorong kaleng
mint 23. Mekanik gesekan hilang (lantai licin) — bukan kejar
kabur/muncrat/membesar/roboh/magnet/tuas/tarik-menarik.

## Status
- STAGING/GATES selesai 2026-12-17: stage/set/takes/timeline/
  look/solids lengkap, WORDS timing rencana segmen Rehan.
- Audio: track SFX+music bed sintesis 36,000 dtk
  (public/sfx-bed-lantai-licin.mp3, -22,5 LUFS level di bawah
  suara, bed terus berjalan anti dead-air) terpasang sebagai
  AUDIO.voice untuk render video track TANPA narasi.
  audio-stitch.py siap: seg1..8.mp3 Rehan di
  ~/workspace/suara-referensi/rehan-lantai-licin-seg/ ->
  public/narasi-lantai-licin.mp3 loudnorm I=-14 TP=-1.5
  (gate audio QC ref 20), lalu mux ganti audio ke video
  track -> ~/workspace/episode-lantai-licin.mp4.
- Paket upload: goals/.../hidden_files/paket-lantai-licin.json
  (video_path final episode-lantai-licin.mp4).

## Beat / kamera (aturan user 2026-12-11)
1. hook 0-4 MS medium: Arza meluncur miring lantai
   mengkilap frame 1, ember terbalik, papan LICIN!, Dira
   menatap dari ujung lorong. (Naskah menulis wide; camera
   checker menolak beat-1 wide — MS lebar tetap menampilkan
   konflik utuh, pola ep25/26.)
2. rem 4-9 MS medium: rem pakai kaki, kaki selip bergantian.
3. rak 9-14 MS medium: pegangan rak timur, rak+kaleng
   goyang, Dira lari tepi kering utara.
4. balik 14-19 FS wide: luncur balik barat melewati ember,
   Dira ke tumpukan keset.
5. twist 19-24 MCU close (important, satu-satunya close +
   push-in 1,08): keset merah/oranye/teal/ungu+kardus
   dihampar, Arza melambat.
6. berhenti 24-29 FS wide: berhenti di depan Dira di keset,
   ember ditegakkan.
7. payoff 29-33 MS medium: jalan pelan di jalur keset,
   cheer berhenti.
8. cta 33-36 MS medium: berdua melambai frontal berhenti,
   loop ke hook.
Camera distance checker: PASS close 14% / medium 58% /
wide 28%. Face-direction gate: muka+badan profil ngadep arah
luncur/target semua beat bergerak, frontal hanya cheer
berhenti + CTA. Sub-gerak tiap 2-3 dtk: kaki selip, rak
goyang, keset terhampar satu-satu, kilau lantai berkilap.

## Narasi rencana (39 kata, Rehan — BELUM direkam, parent)
"Lantainya licin, Arza meluncur terus! Direm pakai kaki,
malah makin selip! Pegangan rak, raknya ikut goyang! Eh,
meluncur balik lagi! Dihampar keset... mulai ngerem!
Berhenti juga akhirnya! Lantai licin, jalurnya yang
diganti! Jangan lupa like, subscribe, dan komen ya."
SFX (sudah di audio-stitch.py): gesekan sepatu keramik,
ember terguling, selip beruntun, rak berderit + kaleng
bergeser, whoosh luncur balik, keset dihampar, luncuran
melambat, ding payoff + music bed arpeggio C-Am-F-G.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 warnings=0.
- Camera distance: PASS 36 dtk close 14% medium 58% wide 28%.
- Template fingerprint: PASS gerak=92% durasi=36s
  (previous 26/25/24, resolver dira).
- Preupload score: PASS hook 90/hold 85/payoff 88/share 84/
  platform 90 rata-rata 87,4, tepat 3 perbaikan naskah.
- Distinctness: Arza kuning topi biru / Dira hijau tidak
  berbagi warna dominan, lawan lantai cyan + dinding peach;
  keset merah/oranye/teal/ungu kontras lawan keramik; BW
  siluet topi berparuh vs cloche hijau terbaca beda.
- Proof stills + contact sheet warna/BW:
  ~/workspace/stickman-stills/27-lantai-licin/
  (frame 0,60,195,345,495,645,765,915,1035).

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-lantai-licin-seg/seg1..8.mp3,
  jalankan audio-stitch.py, mux ganti audio ->
  ~/workspace/episode-lantai-licin.mp4.
- audio_qc_check.py + upload_package_check.py pada file
  final hasil mux (loudness -15,5..-12 LUFS, TP <=-1 dBTP,
  dead air <=0,9 dtk).
- Upload terjadwal slot 2026-12-18 08.00 WIB; komentar
  pancingan cron 08.02 WIB sudah dibuat.
- Ukur view 1/6/24/72 jam umur sama vs Bulan Nyangkut.

## Render video track 2026-12-17
Render Final720 lite chunked GH Actions run 50068815968
sukses -> ~/workspace/episode-lantai-licin-video.mp4
720x1280 30fps 1080 frame 36,011 dtk, audio AAC SFX+bed
-22,5 LUFS (level di bawah suara, belum narasi; audio QC
hanya FAIL loudness, tidak ada dead air/true peak), 0 black
frame, QC strip 9 titik dicek visual, upload_package_check
PASS pada salinan paket dengan video_path video track.
Tinggal narasi Rehan -> audio-stitch.py -> mux ganti audio
-> episode-lantai-licin.mp4 -> audio QC + paket final.
