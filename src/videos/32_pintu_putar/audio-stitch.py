#!/usr/bin/env python3
"""Stitch narasi Rehan + SFX + music bed episode 32 "Terjebak di Pintu Putar!".

8 segmen website ElevenLabs (seg1..8.mp3) ditaruh di awal beat
masing-masing (tempo asli, tanpa time-stretch), SFX sintesis di
titik aksi, music bed pad sintesis terus berjalan (mengisi jeda
antar segmen, gate audio 2026-12-17: tidak ada dead air >0,9
dtk), master loudnorm I=-14 TP=-1,5 (target -15,5..-12 LUFS,
true peak <=-1 dBTP), tepat 38,000 dtk.

Input : ~/workspace/suara-referensi/rehan-pintu-putar-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-pintu-putar.mp3
Mux   : bila ~/workspace/episode-pintu-putar-video.mp4 ada (video
        track render Final720 tanpa narasi), otomatis mux ke
        ~/workspace/episode-pintu-putar.mp4 (video copy, audio AAC).
Sesudah jalan: cek tools/audio_qc_check.py pada
episode-pintu-putar.mp4; bila batas ucapan asli bergeser jauh dari
WORDS rencana, retime timeline.ts lalu render ulang video track.

SFX rencana naskah: derit + desis pintu putar muter, langkah
di dalam drum, panel didorong, ketuk kaca, putaran melambat,
ding celah keluar, langkah mulus payoff, ding payoff.
Env override untuk uji: PINTU_SEG_DIR, PINTU_OUT, PINTU_VIDEO,
PINTU_MUX_OUT.
"""
import os
import subprocess
import sys

SEG_DIR = os.environ.get(
    "PINTU_SEG_DIR",
    os.path.expanduser("~/workspace/suara-referensi/rehan-pintu-putar-seg"))
OUT = os.environ.get(
    "PINTU_OUT",
    os.path.expanduser("~/workspace/arza-gh-render/public/narasi-pintu-putar.mp3"))
VIDEO = os.environ.get(
    "PINTU_VIDEO", os.path.expanduser("~/workspace/episode-pintu-putar-video.mp4"))
MUX_OUT = os.environ.get(
    "PINTU_MUX_OUT", os.path.expanduser("~/workspace/episode-pintu-putar.mp4"))
# mulai segmen per beat (hook..cta), pola ep26
SEG_STARTS = [0.12, 4.80, 9.80, 14.80, 19.80, 24.80, 29.80, 34.55]
TOTAL = 38.0

# (sumber lavfi, delay_ms, volume) — SFX sintesis di titik aksi
SFX = [
    # derit + desis pintu putar terus (dua lapis rendah) + langkah di drum
    ("sine=frequency=64:duration=37.5", 100, 0.05),
    ("sine=frequency=96:duration=37.5", 100, 0.03),
    ("anoisesrc=duration=1.8:color=pink:amplitude=0.5", 300, 0.06),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 900, 0.09),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 2100, 0.09),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 3400, 0.09),
    # muter makin kencang: desis rapat + langkah cepat + ketuk kaca
    ("anoisesrc=duration=2.2:color=pink:amplitude=0.7", 4800, 0.08),
    ("anoisesrc=duration=0.15:color=white:amplitude=0.8", 5400, 0.10),
    ("anoisesrc=duration=0.15:color=white:amplitude=0.8", 6200, 0.10),
    ("sine=frequency=1560:duration=0.25", 7100, 0.07),
    ("anoisesrc=duration=0.15:color=white:amplitude=0.8", 8000, 0.10),
    ("anoisesrc=duration=1.8:color=pink:amplitude=0.6", 8600, 0.07),
    # Goldman ikut masuk: langkah mendekat + panel berderit + ketuk kaca
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 10200, 0.09),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 11200, 0.09),
    ("sine=frequency=118:duration=0.9", 12400, 0.09),
    ("sine=frequency=1560:duration=0.25", 13300, 0.07),
    ("anoisesrc=duration=1.4:color=pink:amplitude=0.5", 13800, 0.06),
    # dorong pelan seirama: derit melambat turun nada + langkah pelan
    ("sine=frequency=110:duration=2.4", 15200, 0.08),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.6", 16800, 0.08),
    ("sine=frequency=88:duration=2.4", 18000, 0.08),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.6", 19400, 0.08),
    # irama: langkah kecil teratur + ding celah mendekat
    ("anoisesrc=duration=0.15:color=white:amplitude=0.6", 20800, 0.08),
    ("anoisesrc=duration=0.15:color=white:amplitude=0.6", 22400, 0.08),
    ("sine=frequency=880:duration=0.6", 23600, 0.10),
    # keluar mulus: ding celah keluar + langkah bebas + Goldman menyusul
    ("sine=frequency=1175:duration=0.9", 24700, 0.11),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 25800, 0.09),
    ("anoisesrc=duration=0.18:color=white:amplitude=0.7", 27000, 0.09),
    ("sine=frequency=1046:duration=0.8", 27900, 0.10),
    # payoff derit pelan teratur + ding ceria
    ("sine=frequency=82:duration=3.2", 29800, 0.06),
    ("sine=frequency=1318:duration=1.1", 30400, 0.11),
    ("sine=frequency=1760:duration=0.9", 30800, 0.07),
]


def bed_expr() -> str:
    """Music bed pad C-Am-F-G tiap 2 dtk + denyut bass lembut.

    Amplitudo kecil (di bawah narasi), terus berjalan 38 dtk
    supaya jeda antar segmen tidak hening total.
    """
    chords = [  # (mulai_mod8, [freq...])
        (0, [261.6, 329.6, 392.0]),   # C
        (2, [220.0, 261.6, 329.6]),   # Am
        (4, [174.6, 220.0, 261.6]),   # F
        (6, [196.0, 246.9, 293.7]),   # G
    ]
    terms = []
    for start, freqs in chords:
        gate = f"(gte(mod(t\\,8)\\,{start})*lt(mod(t\\,8)\\,{start + 2}))"
        for fr in freqs:
            terms.append(f"{gate}*0.045*sin(2*PI*{fr}*t)")
            terms.append(f"{gate}*0.018*sin(2*PI*{fr * 2}*t)")
    # denyut bass 2x/dtk + goyang volume pad pelan
    terms.append("0.05*sin(2*PI*130.8*t)*pow(0.5+0.5*sin(2*PI*2*t)\\,2)")
    return "+".join(terms)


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
        bp = ",bandpass=f=1800:width_type=o:w=1.2" if "anoisesrc" in src else ""
        filters.append(
            f"[{idx}:a]aresample=48000{bp},volume={vol},"
            f"afade=t=in:st=0:d=0.05,afade=t=out:st=0:d=10,"
            f"adelay={delay}|{delay}[s{j}]")
        labels.append(f"[s{j}]")
    # music bed terus berjalan
    bed_idx = len(segs) + len(SFX)
    inputs += ["-f", "lavfi", "-i",
               f"aevalsrc=exprs='{bed_expr()}':s=48000:d={TOTAL}"]
    filters.append(
        f"[{bed_idx}:a]aresample=48000,lowpass=f=2400,volume=0.9,"
        f"afade=t=in:st=0:d=0.4,afade=t=out:st={TOTAL - 1.2}:d=1.2[bed]")
    labels.append("[bed]")
    filters.append(
        "".join(labels)
        + f"amix=inputs={len(labels)}:duration=longest:normalize=0,"
        + f"atrim=0:{TOTAL},apad=whole_dur={TOTAL},"
        + "loudnorm=I=-14:TP=-1.5:LRA=7[out]")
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

    if os.path.isfile(VIDEO):
        mux = ["ffmpeg", "-y", "-i", VIDEO, "-i", OUT,
               "-map", "0:v:0", "-map", "1:a:0",
               "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
               "-t", str(TOTAL), "-movflags", "+faststart", MUX_OUT]
        r = subprocess.run(mux, capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stderr[-3000:])
            return 1
        probe = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", MUX_OUT], capture_output=True, text=True)
        print(f"MUX OK {MUX_OUT} durasi={probe.stdout.strip()} dtk")
        print("Lanjut: audio_qc_check.py + upload_package_check.py "
              "pada file mux itu sebelum upload/jadwal.")
    else:
        print(f"Video track {VIDEO} belum ada; mux dilewati.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
