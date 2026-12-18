#!/usr/bin/env python3
"""Stitch narasi Rehan + SFX + music bed episode 29 "Bayangan Kabur".

8 segmen website ElevenLabs (seg1..8.mp3) ditaruh di awal beat
masing-masing (tempo asli, tanpa time-stretch), SFX sintesis di
titik aksi, music bed pad sintesis terus berjalan (mengisi jeda
antar segmen, gate audio 2026-12-17: tidak ada dead air >0,9
dtk), master loudnorm I=-14 TP=-1,5 (target -15,5..-12 LUFS,
true peak <=-1 dBTP), tepat 36,000 dtk.

Input : ~/workspace/suara-referensi/rehan-bayangan-kabur-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-bayangan-kabur.mp3
Mux   : bila ~/workspace/episode-bayangan-kabur-video.mp4 ada (video
        track render Final720 tanpa narasi), otomatis mux ke
        ~/workspace/episode-bayangan-kabur.mp4 (video copy, audio AAC).
Sesudah jalan: cek tools/audio_qc_check.py pada
episode-bayangan-kabur.mp4; bila batas ucapan asli bergeser jauh dari
WORDS rencana, retime timeline.ts lalu render ulang video track.

SFX rencana naskah: langkah lari di tanah, lompat pagar,
daun pohon, terkaman tanah, denging matahari, bayangan
menempel, musik nari kecil, ding payoff.
Env override untuk uji: BAYANGAN_SEG_DIR, BAYANGAN_OUT, BAYANGAN_VIDEO,
BAYANGAN_MUX_OUT.
"""
import os
import subprocess
import sys

SEG_DIR = os.environ.get(
    "BAYANGAN_SEG_DIR",
    os.path.expanduser("~/workspace/suara-referensi/rehan-bayangan-kabur-seg"))
OUT = os.environ.get(
    "BAYANGAN_OUT",
    os.path.expanduser("~/workspace/arza-gh-render/public/narasi-bayangan-kabur.mp3"))
VIDEO = os.environ.get(
    "BAYANGAN_VIDEO", os.path.expanduser("~/workspace/episode-bayangan-kabur-video.mp4"))
MUX_OUT = os.environ.get(
    "BAYANGAN_MUX_OUT", os.path.expanduser("~/workspace/episode-bayangan-kabur.mp4"))
# mulai segmen per beat (hook..cta), pola ep26
SEG_STARTS = [0.12, 4.35, 9.35, 14.35, 19.35, 24.35, 29.35, 32.45]
TOTAL = 36.0

# (sumber lavfi, delay_ms, volume) — SFX sintesis di titik aksi
SFX = [
    # hook: bayangan melesat kabur + langkah kecil di tanah
    ("anoisesrc=duration=1.1:color=pink:amplitude=0.7", 150, 0.13),
    ("sine=frequency=210:duration=0.16", 500, 0.08),
    ("sine=frequency=190:duration=0.16", 950, 0.08),
    ("sine=frequency=210:duration=0.16", 1400, 0.08),
    ("sine=frequency=190:duration=0.16", 1850, 0.08),
    # kejar: langkah lari makin cepat + lompat pagar (boing)
    ("anoisesrc=duration=3.4:color=pink:amplitude=0.6", 4100, 0.09),
    ("sine=frequency=240:duration=0.14", 4400, 0.09),
    ("sine=frequency=220:duration=0.14", 4900, 0.09),
    ("sine=frequency=240:duration=0.14", 5400, 0.09),
    ("sine=frequency=620:duration=0.4", 5650, 0.15),
    ("sine=frequency=140:duration=0.35", 6400, 0.14),
    ("sine=frequency=520:duration=0.3", 7600, 0.10),
    # ngumpet: melesat balik + lompat pagar + daun pohon
    ("anoisesrc=duration=1.5:color=pink:amplitude=0.8", 9050, 0.15),
    ("sine=frequency=660:duration=0.35", 9500, 0.13),
    ("anoisesrc=duration=2.6:color=pink:amplitude=0.45", 10800, 0.07),
    ("sine=frequency=300:duration=0.18", 12200, 0.06),
    ("sine=frequency=280:duration=0.18", 13400, 0.06),
    # tangkap: terkaman tanah + meluncur + ejekan berkacak pinggang
    ("anoisesrc=duration=0.7:color=pink:amplitude=0.9", 14300, 0.17),
    ("sine=frequency=105:duration=0.5", 14950, 0.18),
    ("anoisesrc=duration=0.9:color=pink:amplitude=0.6", 15200, 0.11),
    ("sine=frequency=740:duration=0.22", 16400, 0.09),
    ("sine=frequency=660:duration=0.22", 17100, 0.09),
    # twist: langkah ke tengah + denging matahari + menyusut
    ("anoisesrc=duration=1.8:color=pink:amplitude=0.45", 19500, 0.07),
    ("sine=frequency=1568:duration=2.4", 20800, 0.05),
    ("sine=frequency=2093:duration=1.8", 21600, 0.04),
    ("sine=frequency=880:duration=0.8", 22600, 0.08),
    # balik: bayangan menempel (pop) + dua lompatan sama
    ("anoisesrc=duration=0.3:color=white:amplitude=0.9", 24400, 0.16),
    ("sine=frequency=520:duration=0.45", 24600, 0.13),
    ("sine=frequency=300:duration=0.2", 25700, 0.10),
    ("sine=frequency=300:duration=0.2", 27200, 0.10),
    # payoff: nari kecil + ding jempol
    ("sine=frequency=784:duration=0.3", 29300, 0.09),
    ("sine=frequency=880:duration=0.3", 30000, 0.09),
    ("sine=frequency=988:duration=0.3", 30700, 0.09),
    ("sine=frequency=1318:duration=1.0", 31500, 0.11),
    ("sine=frequency=1760:duration=0.8", 31900, 0.07),
]


def bed_expr() -> str:
    """Music bed pad C-Am-F-G tiap 2 dtk + denyut bass lembut.

    Amplitudo kecil (di bawah narasi), terus berjalan 36 dtk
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
