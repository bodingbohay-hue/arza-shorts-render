#!/usr/bin/env python3
"""Stitch narasi Rehan + SFX sinkron episode 26 "Bulan Nyangkut".

Pola ep25: 8 segmen website ElevenLabs (seg1..8.mp3) ditaruh di
awal beat masing-masing (tempo asli, tanpa time-stretch), SFX
sintesis ffmpeg di titik aksi, loudnorm -17 LUFS, tepat 36,000 dtk.

Input : ~/workspace/suara-referensi/rehan-bulan-nyangkut-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-bulan-nyangkut.mp3
Sesudah jalan: set AUDIO.voice='narasi-bulan-nyangkut.mp3' di
set.tsx, retime WORDS timeline.ts dari batas ucapan asli
(silencedetect), render Final720 lite chunked GitHub Actions.

SFX rencana naskah: tali menegang berderit, daun bergesek, tangga
berderit, sapu menyapu udara, whoosh jatuh melayang, pantulan
empuk balon, letusan + confetti, ding payoff. (Tawa kecil tidak
disintesis; ambil dari segmen Rehan bila ada.)
"""
import os
import subprocess
import sys

SEG_DIR = os.path.expanduser("~/workspace/suara-referensi/rehan-bulan-nyangkut-seg")
OUT = os.path.expanduser("~/workspace/arza-gh-render/public/narasi-bulan-nyangkut.mp3")
# mulai segmen per beat (hook..cta), pola ep25
SEG_STARTS = [0.12, 4.35, 9.35, 14.35, 19.35, 24.35, 29.35, 32.45]  # seg8 digeser awal: ucapan 3,47 dtk agar tidak kepotong di 36,0
TOTAL = 36.0

# (sumber lavfi, delay_ms, volume) — SFX sintesis di titik aksi
SFX = [
    # tali menegang berderit saat Arza narik (hook/tarik/tangga)
    ("sine=frequency=82:duration=0.7", 300, 0.10),
    ("sine=frequency=74:duration=0.7", 2100, 0.09),
    ("sine=frequency=88:duration=0.6", 5200, 0.09),
    ("sine=frequency=78:duration=0.6", 11800, 0.07),
    # daun bergesek berjatuhan (tarik/tangga/sapu)
    ("anoisesrc=duration=2.6:color=pink:amplitude=0.5", 4600, 0.05),
    ("anoisesrc=duration=2.4:color=pink:amplitude=0.5", 10200, 0.045),
    ("anoisesrc=duration=2.6:color=pink:amplitude=0.5", 15200, 0.05),
    # tangga berderit saat Dira manjat
    ("sine=frequency=118:duration=0.45", 10600, 0.08),
    ("sine=frequency=104:duration=0.45", 12300, 0.08),
    # sapu menyapu udara tiap dorongan
    ("anoisesrc=duration=0.5:color=white:amplitude=0.6", 15900, 0.06),
    ("anoisesrc=duration=0.5:color=white:amplitude=0.6", 17050, 0.06),
    ("anoisesrc=duration=0.5:color=white:amplitude=0.6", 18200, 0.07),
    # whoosh jatuh melayang pelan
    ("anoisesrc=duration=3.4:color=pink:amplitude=0.7", 19700, 0.09),
    # pantulan empuk balon mendarat + pantulan kecil
    ("sine=frequency=165:duration=0.4", 24350, 0.16),
    ("sine=frequency=140:duration=0.35", 25100, 0.11),
    # letusan balon + confetti + ding payoff
    ("anoisesrc=duration=0.35:color=white:amplitude=1.0", 29400, 0.5),
    ("anoisesrc=duration=1.8:color=pink:amplitude=0.5", 29550, 0.06),
    ("sine=frequency=1318:duration=1.1", 30200, 0.10),
]


def main() -> int:
    segs = [os.path.join(SEG_DIR, f"seg{i}.mp3") for i in range(1, 9)]
    missing = [s for s in segs if not os.path.isfile(s)]
    if missing:
        print("BELUM SIAP: segmen Rehan belum ada:")
        for m in missing:
            print("  -", m)
        print("Generate 8 segmen di website ElevenLabs (suara Rehan), "
              "simpan sebagai seg1..8.mp3 di folder itu, jalankan lagi.")
        return 2

    inputs, filters, labels = [], [], []
    for i, (seg, start) in enumerate(zip(segs, SEG_STARTS)):
        inputs += ["-i", seg]
        ms = int(start * 1000)
        filters.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms}[v{i}]")
        labels.append(f"[v{i}]")
    for j, (src, delay, vol) in enumerate(SFX):
        idx = len(segs) + j
        inputs += ["-f", "lavfi", "-i", src]
        # bandpass daun/sapu/whoosh biar tidak kasar; sine dibiarkan
        bp = ",bandpass=f=1800:width_type=o:w=1.2" if "anoisesrc" in src else ""
        filters.append(
            f"[{idx}:a]aresample=48000{bp},volume={vol},"
            f"afade=t=in:st=0:d=0.05,afade=t=out:st=0:d=10,"
            f"adelay={delay}|{delay}[s{j}]")
        labels.append(f"[s{j}]")
    filters.append(
        "".join(labels)
        + f"amix=inputs={len(labels)}:duration=longest:normalize=0,"
        + f"atrim=0:{TOTAL},apad=whole_dur={TOTAL},"
        + "loudnorm=I=-17:TP=-1.5:LRA=11[out]")
    cmd = ["ffmpeg", "-y", *inputs,
           "-filter_complex", ";".join(filters),
           "-map", "[out]", "-codec:a", "libmp3lame", "-b:a", "192k", OUT]
    print(" ".join(cmd[:6]), "... ->", OUT)
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr[-3000:])
        return 1
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", OUT], capture_output=True, text=True)
    print(f"OK {OUT} durasi={probe.stdout.strip()} dtk")
    print("Lanjut: AUDIO.voice='narasi-bulan-nyangkut.mp3' di set.tsx, "
          "retime WORDS dari silencedetect, gates, render Final720.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
