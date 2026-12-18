#!/usr/bin/env python3
"""Audio stitch ep31 "Kipasnya Meniup Semua!" (36 dtk).

Di folder staging src/videos/31_kipas_meniup/ (disalin dari
draf hidden_files, dummy QC PASS).
Input : ~/workspace/suara-referensi/rehan-kipas-meniup-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-kipas-meniup.mp3
        (36,000 dtk, loudnorm -14 LUFS) + mux otomatis
        ~/workspace/episode-kipas-meniup-video.mp4 ->
        ~/workspace/episode-kipas-meniup.mp4 bila video track ada.
Music bed pad + dengung kipas berjalan terus (dead air <=0,9 dtk),
SFX: kertas berkibar, lompat, topi meluncur, kursi bergeser,
klik putar kipas, angin sepoi, ding payoff.
Override uji: env KIPAS_SEG_DIR, KIPAS_NARASI_OUT, KIPAS_VIDEO, KIPAS_FINAL.
"""
import math
import os
import random
import struct
import subprocess
import sys
import tempfile
import wave

HOME = os.path.expanduser("~")
SEG_DIR = os.environ.get("KIPAS_SEG_DIR", f"{HOME}/workspace/suara-referensi/rehan-kipas-meniup-seg")
NARASI_OUT = os.environ.get("KIPAS_NARASI_OUT", f"{HOME}/workspace/arza-gh-render/public/narasi-kipas-meniup.mp3")
VIDEO = os.environ.get("KIPAS_VIDEO", f"{HOME}/workspace/episode-kipas-meniup-video.mp4")
FINAL = os.environ.get("KIPAS_FINAL", f"{HOME}/workspace/episode-kipas-meniup.mp4")
DUR = 36.0
SR = 44100
# Mulai segmen rencana (sinkron timeline.ts WORDS)
STARTS = [0.12, 4.65, 9.15, 13.65, 18.15, 22.65, 27.15, 31.80]


def synth_bed(path):
    """Pad akor + dengung kipas + SFX sederhana, stereo 36 dtk."""
    random.seed(31)
    n = int(DUR * SR)
    chords = [(261.63, 329.63, 392.00), (220.00, 261.63, 329.63),
              (174.61, 220.00, 261.63), (196.00, 246.94, 293.66)]
    # SFX: (mulai, durasi, jenis, frekuensi)
    sfx = [(0.3, 2.5, "whoosh", 0), (5.2, 0.8, "whoosh", 0),
           (9.6, 1.6, "whoosh", 0), (14.2, 1.2, "scrape", 0),
           (18.6, 0.25, "click", 0), (19.0, 2.0, "whoosh", 0),
           (23.0, 1.5, "whoosh", 0), (27.4, 0.9, "ding", 1318.5),
           (31.9, 0.9, "ding", 1567.98)]
    frames = bytearray()
    noise_lp = 0.0
    for i in range(n):
        t = i / SR
        chord = chords[int(t // 4.5) % len(chords)]
        pad = sum(math.sin(2 * math.pi * f * t) for f in chord) / len(chord)
        pad *= 0.10 * (0.85 + 0.15 * math.sin(2 * math.pi * 0.25 * t))
        # dengung kipas: noise lowpass, kencang 0-18, sepoi sesudah twist
        fan_gain = 0.16 if t < 18 else max(0.05, 0.16 - (t - 18) * 0.03)
        noise_lp += 0.08 * ((random.random() * 2 - 1) - noise_lp)
        fan = noise_lp * fan_gain + 0.02 * math.sin(2 * math.pi * 120 * t) * (fan_gain / 0.16)
        val = pad + fan
        for start, dur, kind, freq in sfx:
            if start <= t < start + dur:
                x = (t - start) / dur
                env = math.sin(math.pi * x)
                if kind == "whoosh":
                    val += (random.random() * 2 - 1) * 0.10 * env
                elif kind == "scrape":
                    val += (random.random() * 2 - 1) * 0.07 * env * (0.5 + 0.5 * math.sin(2 * math.pi * 30 * t))
                elif kind == "click":
                    val += 0.25 * env * math.sin(2 * math.pi * 1800 * t)
                elif kind == "ding":
                    val += 0.16 * (1 - x) * math.sin(2 * math.pi * freq * t)
        # fade ujung loop
        if t < 0.05:
            val *= t / 0.05
        if t > DUR - 0.3:
            val *= max(0.0, (DUR - t) / 0.3)
        s = max(-1.0, min(1.0, val))
        frames += struct.pack("<hh", int(s * 32767), int(s * 32767))
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(bytes(frames))


def run(cmd):
    print("+", " ".join(cmd))
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr[-3000:])
        sys.exit(r.returncode)


def main():
    segs = [os.path.join(SEG_DIR, f"seg{i}.mp3") for i in range(1, 9)]
    missing = [s for s in segs if not os.path.exists(s)]
    if missing:
        print("Segmen belum ada:", *missing, sep="\n  ")
        sys.exit(2)
    os.makedirs(os.path.dirname(NARASI_OUT), exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        bed = os.path.join(td, "bed.wav")
        synth_bed(bed)
        inputs, filters = ["-i", bed], []
        for seg in segs:
            inputs += ["-i", seg]
        labels = ["[0:a]volume=1.0[bed]"]
        mix = "[bed]"
        for i, start in enumerate(STARTS, start=1):
            ms = int(start * 1000)
            labels.append(f"[{i}:a]aresample=44100,adelay={ms}|{ms},volume=1.6[v{i}]")
            mix += f"[v{i}]"
        filters = ";".join(labels) + f";{mix}amix=inputs=9:duration=first:normalize=0,"
        filters += f"atrim=0:{DUR},loudnorm=I=-14:TP=-1.5:LRA=11[out]"
        run(["ffmpeg", "-y", *inputs, "-filter_complex", filters,
             "-map", "[out]", "-t", str(DUR), "-c:a", "libmp3lame",
             "-b:a", "192k", NARASI_OUT])
    print("Narasi:", NARASI_OUT)
    if os.path.exists(VIDEO):
        run(["ffmpeg", "-y", "-i", VIDEO, "-i", NARASI_OUT,
             "-map", "0:v", "-map", "1:a", "-c:v", "copy",
             "-c:a", "aac", "-b:a", "192k", "-t", str(DUR), FINAL])
        print("Final mux:", FINAL)
    else:
        print("Video track belum ada, mux dilewati:", VIDEO)


if __name__ == "__main__":
    main()
