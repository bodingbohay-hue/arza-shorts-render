# Arza Shorts — Render (GitHub Actions)

Render gratis untuk serial YouTube Shorts anak **Arza** (stickman, Remotion +
Three.js). Repo ini berisi proyek Remotion lengkap + workflow GitHub Actions
supaya render bisa jalan di cloud tanpa VM yang restart tengah jalan.

## Cara render

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **"Render video"** di sidebar kiri.
3. Klik **Run workflow**, isi:
   - **video**: folder cerita di `src/videos/` (mis. `04_hujan`)
   - **composition**: `Final720` (720x1280, 30fps — untuk Shorts), `Video`
     (1080x1920), atau `Preview` (540x960, cepat untuk tes)
   - **look**: `lite` (default) atau `full`
4. Tunggu job selesai (±2–4 jam untuk satu episode 55 detik), lalu download
   MP4 dari **Artifacts** di halaman job (disimpan 7 hari).

Satu job dibatasi 6 jam oleh GitHub — satu episode muat dengan aman.

## Isi repo

| Path | Keterangan |
| --- | --- |
| `src/videos/04_hujan/` | Episode C — "Arza dan Hujan Deras" (sudah ada, bukti konsep) |
| `src/videos/02_es_krim/` | Tes awal Dodo & es krim (arsip) |
| `src/videos/03_lineup/` | Foto lineup 4 karakter (arsip) |
| `src/videos/01_example/` | Contoh bawaan kit |
| `src/videos/_template/` | Template episode baru |
| `src/engine/` | Engine render: karakter, kamera, set toko GROCERY, caption |
| `public/` | Audio: narasi Episode C (`narasi-episode-c.mp3`) + bed/wav |
| `.github/workflows/render-video.yml` | Workflow render |

`VIDEO` (env var) memilih folder cerita, `REMOTION_LOOK` memilih tier
cahaya (`lite`/`full`). Detail engine ada di `CODE_README.md`.

## Karakter (desain terkunci)

- **Arza** — topi biru, baju kuning garis, celana biru (dominan kuning)
- **Dira** — topi hijau kubah + bunga, kaos hijau garis + suspender merah,
  celana khaki (dominan hijau)
- **Amira** — sanggul ungu, gaun ungu muda polkadot (dominan ungu)
- **Goldman** — fedora cokelat, kacamata, setelan biru, dasi merah, celemek
  krem (dominan biru tua + cokelat)

## Yang masih kurang sebelum test render Episode A

- **Staging/takes Episode A** ("Arza dan Es Krim Bertiga") belum dibuat —
  folder `src/videos/05_eskrim/` (atau nama sejenis) + `public/narasi-episode-a.mp3`
  ditambahkan begitu staging selesai. Workflow tidak perlu diubah.
- **Narasi Episode A** (Rehan, 9 segmen) sedang digenerate — setelah jadi,
  file MP3-nya ditaruh di `public/` dan `set.tsx` episode A menunjuk ke sana.

## Catatan

- Repo ini publik dan **tidak berisi kredensial/API key apa pun**. Jangan
  commit file `.env`, kunci, atau token ke sini.
- Render di sini deterministik: kode + input yang sama menghasilkan video
  yang sama bagusnya dengan render di mesin lain.
- `node_modules/` dan `out/` tidak di-commit (lihat `.gitignore`).
