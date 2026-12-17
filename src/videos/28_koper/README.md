# 28 Kopernya Nggak Mau Tutup, Isinya Mental Semua! — video track (2026-12-17)

36 detik, 1080 frame, 30fps, 8 beat. Slot **2026-12-18 19.00
WIB** (Lantai Licin 18 Des 08.00 slot pagi). Audiens umum, Not
made for kids, AI disclosure Yes. Judul: "Kopernya Nggak Mau
Tutup, Isinya Mental Semua! 🧳 #shorts". Deskripsi: Koper
kepenuhan, didudukin bertiga tetap mental! Goldman bisa nutup
pakai cara apa? #Arza #Animasi #CeritaKeluarga #Shorts #fyp
#belajaranak #anakanak #fyppppp
Komentar pancingan: "Koper kepenuhan begini, kamu dudukin
paksa atau keluarin isinya dulu?" (cron runonce
`arza-bait-koper-2026-12-18` 2026-12-18 19.02 WIB, akun
muspik999@gmail.com saja).
Cast Arza (kuning/topi biru, duduk di tutup) + Amira (ungu,
duduk berdua + pegang bantal payoff) + Goldman (biru
tua/cokelat, resolver: pisahkan bantal + ikat tali). Dira
tidak tampil (variasi pemain).
Set teras rumah sore (custom): dinding krem-sage, atap teras,
tiang, jendela hangat, pintu teal, lampu string, lantai teras
abu-biru berubin + karpet terakota, koper merah besar
menganga gunungan baju teal/pink/putih/biru + bantal krem
besar, tali pengikat teal tergulung di lantai kanan sejak
hook. Beda dari dalam toko pagi 27 / depan toko malam 26 /
lapangan sore 25.
Mekanik tekanan isi koper: makin ditekan makin mental keluar —
bukan kejar kabur/muncrat/membesar/roboh/magnet/tuas/gesekan.

## Status
- STAGING/PROOF 2026-12-17: stage/set/takes/timeline/look/
  solids lengkap, AUDIO.voice null (narasi Rehan BELUM dibuat,
  WORDS timing rencana per beat), proof stills + contact sheet
  warna/BW di ~/workspace/stickman-stills/28-koper/.
- Render still: VIDEO=28_koper node scripts/stills.mjs
  ~/workspace/stickman-stills/28-koper
  0,60,195,300,495,645,765,915,1035
- Audio stitch siap: audio-stitch.py di folder ini (8 segmen
  Rehan seg1..8.mp3 dari
  ~/workspace/suara-referensi/rehan-koper-seg/ + SFX sintesis +
  music bed pad terus berjalan -> public/narasi-koper.mp3
  36,000 dtk loudnorm -14 LUFS; otomatis mux
  ~/workspace/episode-koper-video.mp4 ->
  ~/workspace/episode-koper.mp4 bila video track ada).
  Diuji segmen dummy: stitch 36,000 dtk, audio QC PASS
  -14,4 LUFS TP -2,2 dBTP tanpa dead air.

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MS medium: koper merah besar menganga gunungan
   baju frame 1, Arza duduk memantul di tutup, Amira+Goldman
   menatap celah, tali terlihat lantai kanan. (Naskah menulis
   wide; camera checker menolak beat-1 wide — MS grup tetap
   menampilkan koper+tali utuh, pola ep25/26.)
2. tekan 4-9 MS medium: ditekan bertiga, tutup turun sedikit,
   baju menyembul celah samping, ketiganya menatap celah.
3. mental 9-14 MS medium: tutup mental, bantal+baju+bola
   terlontar, Arza terjungkal duduk di teras muka ke koper,
   bantal mendarat lagi di gunungan (nyambung twist).
4. duduk 14-19 FS wide: Arza+Amira duduk berdua di tutup
   bergetar berpegangan, kaus kaki menyembul celah depan,
   Goldman sadar tali di lantai (eureka).
5. twist 19-24 MCU close (important, satu-satunya close +
   push-in satu-satunya 1,06): Goldman keluarkan bantal besar,
   lilitkan + tarik tali, tutup turun rapat, klik.
6. terkunci 24-29 FS wide: koper rapat terikat, Goldman
   menepuk tutupnya, Arza+Amira menatap.
7. payoff 29-33 MS medium: Arza angkat koper terikat satu
   tangan jempol ke Goldman, bantal besar di tangan Amira.
8. cta 33-36 MS medium: bertiga melambai frontal berhenti,
   koper terikat + bantal terlihat, loop ke hook.
Camera distance checker: close 14% / medium 58% / wide 28%.
Face-direction gate (user 2026-12-13): muka+badan profil
ngadep koper/celah/tali/bantal di semua beat bergerak,
frontal hanya CTA melambai berhenti.
Sub-gerak tiap 2-3 dtk: tutup memantul/bergetar, baju
menyembul, kaus kaki bergoyang, tali ditarik, bantal dipindah.

## Naskah narasi rencana (34 kata, Rehan — BELUM direkam)
"Kopernya nggak mau tutup! Ditekan bertiga, bajunya
menyembul! Eh, mental semua! Didudukin lagi, tetap menganga!
Bantalnya dikeluarin, diikat tali... Tutup juga akhirnya!
Koper penuh, yang besar dipisah! Jangan lupa like, subscribe,
dan komen ya."
SFX (sudah di audio-stitch.py): resleting macet, baju
menyembul, pegas tutup mental, bantal terlontar, tutup
bergetar, tali ditarik berderit, klik terkunci, ding payoff.

## Kurang untuk tayang (parent)
- Narasi Rehan 8 segmen website ElevenLabs ->
  ~/workspace/suara-referensi/rehan-koper-seg/seg1..8.mp3,
  jalankan audio-stitch.py (mux otomatis ke
  ~/workspace/episode-koper.mp4), audio_qc_check +
  upload_package_check pada file mux. Bila batas ucapan asli
  bergeser jauh dari WORDS rencana, retime timeline.ts +
  render ulang video track sebelum mux.
- Upload terjadwal slot 2026-12-18 19.00 WIB paket
  ~/workspace/goals/youtube-shorts-channel-monetization/hidden_files/paket-koper.json,
  Not made for kids, AI disclosure Yes.
- Ukur view 1/6/24/72 jam umur sama vs Lantai Licin/Gerobak Es.

## Bukti cek
- Gates engine: PASS hard=0 waived=0 (peringatan EDGE muka di
  tepi frame pada beat grup/close, dicek visual di stills).
- Camera distance checker: PASS 36 dtk close 14% medium 58%
  wide 28%.
- Template fingerprint checker: PASS gerak=92% durasi=36s
  (previous 27/26/25).
- Pre-upload score gate: PASS Hook 89 Hold 86 Payoff 87
  Share 85 Platform 90 rata-rata 87,4, tepat 3 perbaikan
  naskah (gunungan terbaca frame 1; duduk lagi beda lewat
  kaus kaki; tali terlihat sejak hook) — ketiganya diterapkan
  di staging.
- Distinctness: Arza kuning topi biru / Amira ungu / Goldman
  biru tua+cokelat; koper merah, lantai abu-biru, dinding
  krem-sage, baju gunungan tanpa kuning dominan, tali teal
  kontras lawan lantai + koper; BW siluet topi berparuh vs
  sanggul gaun vs fedora+kacamata.

## Video track final 2026-12-17
Render Final720 lite chunked GH Actions run 50068381082 sukses
-> ~/workspace/episode-koper-video.mp4 720x1280 30fps 1080
frame 36,000 dtk video (36,011 dtk container, AAC senyap),
0 black frame, strip 9 titik dari file final dicek visual
(~/workspace/stickman-stills/28-koper/strip-final.jpg) cocok
proof. Commit staging b8d1990. Menunggu narasi Rehan parent:
jalankan audio-stitch.py -> mux otomatis
~/workspace/episode-koper.mp4, lalu audio_qc_check +
upload_package_check sebelum upload terjadwal.
