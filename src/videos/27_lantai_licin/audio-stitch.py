#!/usr/bin/env python3
"""Stitch narasi Rehan + SFX + music bed ep27 "Lantai Licin".

Pola ep26 + gate audio QC ref 20 (2026-12-17): music bed
sintesis ceria terus berjalan (mengisi jeda narasi, tidak ada
dead air >0,9 dtk), SFX sintesis ffmpeg di titik aksi,
master loudnorm I=-14:TP=-1.5 (target -15,5..-12 LUFS,
TP <=-1 dBTP), tepat 36,000 dtk.

Input : ~/workspace/suara-referensi/rehan-lantai-licin-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-lantai-licin.mp3
Mode  : --bed-only -> public/sfx-bed-lantai-licin.mp3
        (SFX+bed saja tanpa narasi, level di bawah suara;
        dipakai video track render sebelum narasi ada)
Sesudah stitch penuh: mux ke video track (ganti audio):
  ffmpeg -i episode-lantai-licin-video.mp4 -i public/narasi-lantai-licin.mp3
    -map 0:v -map 1:a -c:v copy -c:a aac -shortest episode-lantai-licin.mp4
lalu audio_qc_check.py + upload_package_check.py pada file final.

SFX rencana naskah: gesekan sepatu di keramik, ember
terguling, selip beruntun, rak berderit + kaleng bergeser,
whoosh luncur balik, keset dihampar, luncuran melambat,
ding payoff.
"""
import math
import os
import struct
import subprocess
import sys
import tempfile
import wave

SEG_DIR = os.path.expanduser("~/workspace/suara-referensi/rehan-lantai-licin-seg")
OUT_FULL = os.path.expanduser("~/workspace/arza-gh-render/public/narasi-lantai-licin.mp3")
OUT_BED = os.path.expanduser("~/workspace/arza-gh-render/public/sfx-bed-lantai-licin.mp3")
SEG_STARTS = [0.12, 4.35, 9.35, 14.35, 19.35, 24.35, 29.35, 32.55]
TOTAL = 36.0

# (sumber lavfi, delay_ms, volume) — SFX sintesis di titik aksi
SFX = [
    # gesekan sepatu di keramik + ember terguling (hook)
    ("anoisesrc=duration=2.8:color=white:amplitude=0.6", 150, 0.055),
    ("sine=frequency=196:duration=0.35", 350, 0.14),
    ("sine=frequency=147:duration=0.3", 780, 0.10),
    # selip beruntun (rem gagal)
    ("anoisesrc=duration=0.45:color=white:amplitude=0.6", 4600, 0.06),
    ("anoisesrc=duration=0.45:color=white:amplitude=0.6", 5650, 0.065),
    ("anoisesrc=duration=0.5:color=white:amplitude=0.6", 6700, 0.07),
    ("anoisesrc=duration=0.45:color=white:amplitude=0.6", 7800, 0.06),
    # rak berderit + kaleng bergeser (rak goyang)
    ("sine=frequency=96:duration=0.6", 9750, 0.10),
    ("sine=frequency=84:duration=0.6", 10900, 0.09),
    ("sine=frequency=1240:duration=0.18", 10300, 0.05),
    ("sine=frequency=1560:duration=0.16", 11600, 0.045),
    ("sine=frequency=1180:duration=0.18", 12800, 0.05),
    # whoosh luncur balik melewati ember
    ("anoisesrc=duration=3.6:color=pink:amplitude=0.7", 14200, 0.085),
    ("sine=frequency=174:duration=0.3", 17400, 0.09),
    # keset+kardus dihampar satu-satu (twist)
    ("anoisesrc=duration=0.4:color=pink:amplitude=0.6", 19450, 0.09),
    ("anoisesrc=duration=0.4:color=pink:amplitude=0.6", 20170, 0.085),
    ("anoisesrc=duration=0.4:color=pink:amplitude=0.6", 20890, 0.09),
    ("anoisesrc=duration=0.4:color=pink:amplitude=0.6", 21610, 0.085),
    ("anoisesrc=duration=0.45:color=pink:amplitude=0.6", 22330, 0.09),
    # luncuran melambat di keset -> berhenti empuk
    ("anoisesrc=duration=2.6:color=pink:amplitude=0.5", 20500, 0.045),
    ("sine=frequency=220:duration=0.4", 23800, 0.11),
    # ember ditegakkan (berhenti)
    ("sine=frequency=262:duration=0.3", 26200, 0.09),
    # langkah pelan di jalur keset + ding payoff
    ("sine=frequency=330:duration=0.16", 29700, 0.05),
    ("sine=frequency=330:duration=0.16", 30700, 0.05),
    ("sine=frequency=1318:duration=1.1", 31600, 0.10),
]

# Music bed: arpeggio pluck ceria C-Am-F-G + pad lembut,
# 36 dtk penuh tanpa jeda (gate dead air), level rendah.
CHORDS = [  # (root, [nada arpeggio Hz])
    (130.81, [261.63, 329.63, 392.00, 523.25]),   # C
    (110.00, [220.00, 261.63, 329.63, 440.00]),   # Am
    (87.31, [174.61, 220.00, 261.63, 349.23]),    # F
    (98.00, [196.00, 246.94, 293.66, 392.00]),    # G
]
BAR = 2.25  # 16 bar x 2,25 = 36 dtk


def make_bed(path: str) -> None:
    sr = 48000
    n = int(TOTAL * sr)
    frames = bytearray()
    for i in range(n):
        t = i / sr
        bar = int(t / BAR) % 4
        root, notes = CHORDS[bar]
        bt = t % BAR
        # pad akar+kuint lembut
        v = 0.055 * math.sin(2 * math.pi * root * t)
        v += 0.032 * math.sin(2 * math.pi * root * 1.5 * t)
        # pluck arpeggio 8 nada per bar, decay cepat
        step = BAR / 8
        idx = int(bt / step)
        lt = bt - idx * step
        freq = notes[idx % 4] * (2 if idx >= 4 else 1)
        env = math.exp(-lt * 9.0)
        v += 0.11 * env * math.sin(2 * math.pi * freq * t)
        v += 0.035 * env * math.sin(4 * math.pi * freq * t)
        # fade ujung biar loop bersih
        fade = min(1.0, t / 0.25, (TOTAL - t) / 0.6)
        s = max(-1.0, min(1.0, v * fade))
        frames += struct.pack("<hh", int(s * 32767), int(s * 32767))
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(bytes(frames))


def run(bed_only: bool) -> int:
    segs = [os.path.join(SEG_DIR, f"seg{i}.mp3") for i in range(1, 9)]
    if not bed_only:
        missing = [s for s in segs if not os.path.isfile(s)]
        if missing:
            print("BELUM SIAP: segmen Rehan belum ada:")
            for m in missing:
                print("  -", m)
            print("Generate 8 segmen di website ElevenLabs (suara Rehan), "
                  "simpan sebagai seg1..8.mp3 di folder itu, jalankan lagi. "
                  "Atau --bed-only untuk track SFX+bed saja.")
            return 2
    out = OUT_BED if bed_only else OUT_FULL
    with tempfile.TemporaryDirectory() as td:
        bed = os.path.join(td, "bed.wav")
        make_bed(bed)
        inputs, filters, labels = [], [], []
        idx = 0
        if not bed_only:
            for i, (seg, start) in enumerate(zip(segs, SEG_STARTS)):
                inputs += ["-i", seg]
                ms = int(start * 1000)
                filters.append(f"[{idx}:a]aresample=48000,adelay={ms}|{ms}[v{i}]")
                labels.append(f"[v{i}]")
                idx += 1
        inputs += ["-i", bed]
        filters.append(f"[{idx}:a]aresample=48000,volume=0.9[bed]")
        labels.append("[bed]")
        idx += 1
        for j, (src, delay, vol) in enumerate(SFX):
            inputs += ["-f", "lavfi", "-i", src]
            bp = ",bandpass=f=1900:width_type=o:w=1.2" if "anoisesrc" in src else ""
            filters.append(
                f"[{idx}:a]aresample=48000{bp},volume={vol},"
                f"afade=t=in:st=0:d=0.05,afade=t=out:st=0:d=10,"
                f"adelay={delay}|{delay}[s{j}]")
            labels.append(f"[s{j}]")
            idx += 1
        master = ("loudnorm=I=-14:TP=-1.5:LRA=7" if not bed_only
                  else "volume=0.85,alimiter=limit=0.7")
        filters.append(
            "".join(labels)
            + f"amix=inputs={len(labels)}:duration=longest:normalize=0,"
            + f"atrim=0:{TOTAL},apad=whole_dur={TOTAL},{master}[out]")
        cmd = ["ffmpeg", "-y", *inputs,
               "-filter_complex", ";".join(filters),
               "-map", "[out]", "-codec:a", "libmp3lame", "-b:a", "192k", out]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stderr[-3000:])
            return 1
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", out], capture_output=True, text=True)
    print(f"OK {out} durasi={probe.stdout.strip()} dtk"
          + (" (SFX+bed saja, tanpa narasi)" if bed_only else ""))
    if not bed_only:
        print("Lanjut: mux ganti audio ke video track -> "
              "~/workspace/episode-lantai-licin.mp4, lalu "
              "audio_qc_check.py + upload_package_check.py.")
    return 0


if __name__ == "__main__":
    sys.exit(run(bed_only="--bed-only" in sys.argv))
