# 21 Bola-Bolanya Kabur Semua! — FINAL render (2026-12-13, BELUM upload)

32 detik, 960 frame, 30fps, 8 beat x 4 dtk. Audiens umum, Not made for
kids, AI disclosure Yes (rencana upload). Judul: "Bola-Bolanya Kabur
Semua! #shorts". Cast Arza (kuning + topi biru berparuh) + Goldman
(biru tua/cokelat, fedora, kacamata, celemek) + anak kecil figuran prop
teal (lebih pendek dari Arza; rig 'kid' ditolak karena kuning sama
dengan Arza — distinctness). Set taman siang cerah custom (Town/grocery
tidak dipakai, bukan halte hujan 19 / DINER 18): trotoar krem, rumput,
pohon rindang, bangku taman, papan TAMAN, pagar rendah, bunga, lampu
taman, awan. Adaptasi pola 19 Payung: kontinuitas posisi antar-beat,
gerak ke timur profil dir=1 muka/badan ke arah bola (gate arah muka
14), frontal hanya berhenti/reaksi/payoff/CTA. Kamera selatan az12-28.

## Status
- PROOF staging: still 720x1280 frame tengah tiap beat
  (60/180/300/420/540/660/780/900) + contact-sheet.jpg 4x2 +
  contact-sheet-bw.jpg di ~/workspace/stickman-stills/21-bola-kabur/.
- AUDIO.voice narasi-bola-kabur.mp3 32,000 dtk: narasi Rehan 8 segmen
  stitch beat 4 dtk (tempo asli 1,0x) + SFX bola pantul/tangkap/topi.
  WORDS 43 kata retime dari batas ucapan asli. Render chunked run
  49094581378 sukses, final ~/workspace/episode-bola-kabur.mp4
  720x1280 30fps 960 frame, loudness -17,30 LUFS TP -6,24. BELUM upload.
- Render still: VIDEO=21_bola_kabur node scripts/stills.mjs
  ~/workspace/stickman-stills/21-bola-kabur 60,180,300,420,540,660,780,900

## Beat / kamera (aturan user 2026-12-11 variasi wide/medium/close)
1. hook 0-4 MCU close (important): kotak mainan MAINAN tumpah, 6 bola
   warna-warni menggelinding keluar frame1, Arza kaget meraih, Goldman
   kaget. Terbaca tanpa suara.
2. kejar 4-8 MS medium: Arza+Goldman lari profil ke timur mengejar
   bola di depan (Goldman memutar depan kotak), muka ke arah bola.
3. pantul 8-12 MS medium: bola hijau memantul bangku taman balik ke
   tangan Goldman, Arza mengejar sisanya.
4. topi 12-16 MS medium: bola ungu melengkung kena fedora Goldman
   sampai miring (tetap miring sampai CTA) + bintang benturan.
5. tangkap 16-20 FS wide: Arza melompat menangkap bola biru, taman +
   papan TAMAN + adik kecil di timur terbaca.
6. twist 20-24 FS wide: bola merah terakhir berhenti di kaki adik
   kecil yang tertawa lalu diangkatnya; Arza+Goldman berhenti.
7. payoff 24-28 MCU close (important): lempar bola merah bertiga
   adik->Arza->Goldman->adik, bola lain di kaki. Moral di caption.
8. cta 28-32 MS medium: bertiga melambai frontal, papan TAMAN latar.
Camera distance checker: PASS 32 dtk close 25% medium 50% wide 25%
(camera-shots.json di folder stills). Push/pull 0 (push statis per
beat untuk framing, bukan gerakan maju-mundur).
Anti-template fingerprint: PASS gerak 88% (fingerprint.json di folder
stills; struktur beda dari 18/19/20, resolver adik kecil, bukan
Goldman penyelamat).

## Bukti cek
- Gates engine: PASS hard=0 waived=37 (FLOOR lompatan tangkap bola
  biru lf40-78 parabola y maks 0,38, mendarat y=0) warnings=0.
  Perintah: VIDEO=21_bola_kabur npx tsx --tsconfig
  src/videos/21_bola_kabur/tsconfig.json src/engine/check/gates.ts
- Distinctness: Arza kuning vs Goldman biru tua/cokelat vs adik teal,
  tidak berbagi warna dominan; contact sheet BW siluet topi berparuh
  vs fedora tinggi vs anak pendek rambut hitam terbaca beda.
- Arah muka: kejar/pantul/topi/tangkap profil dir=1 menghadap bola/
  arah gerak timur; frontal hanya hook berhenti, twist berhenti,
  payoff, CTA melambai.

## Cacat tersisa (jujur, belum lolos final)
1. Rig tanpa genggaman jari: bola pegangan di samping dada/tangan
   (carry/raise), tidak digenggam; batas rig kit.
2. Fedora miring = overlay prop menutupi fedora asli sejak beat topi;
   dari sudut tertentu tepi brim ganda tipis bisa terlihat.
3. Adik kecil prop sederhana (bukan rig): lengan silinder, mulut
   tertawa statis membesar, tidak ada langkah kaki (diam di timur
   sejak awal, hanya hop/tepuk/lempar/lambai).
4. WORDS/caption timing rencana, belum sinkron suara asli; SFX
   (bola memantul, benturan topi, tawa anak) belum dibuat.
5. Bola besar ala beach ball (diameter ~0,34 m) disengaja agar
   terbaca di HP; bukan bola mainan kecil realistis.
6. Papan TAMAN utuh di tangkap/payoff/cta, tapi tepi kanan kepotong
   di still twist (kamera az26); rumput foreground beat kejar masih
   lebar dan hijau taman sangat vivid (grade day kit).

## Kurang untuk lanjut
1. ACC proof dari Pain/user.
2. Narasi Rehan 8 segmen via website ElevenLabs + stitch 32 dtk +
   retime WORDS dari batas ucapan asli + verifikasi audio.
3. SFX sinkron beat bila diputuskan pakai.
4. Render final + cek 5x video final sebelum upload.
