#!/usr/bin/env python3
"""Stitch narasi Rehan + SFX + music bed episode 28 "Koper".

8 segmen website ElevenLabs (seg1..8.mp3) ditaruh di awal beat
masing-masing (tempo asli, tanpa time-stretch), SFX sintesis di
titik aksi, music bed pad sintesis terus berjalan (mengisi jeda
antar segmen, gate audio 2026-12-17: tidak ada dead air >0,9
dtk), master loudnorm I=-14 TP=-1,5 (target -15,5..-12 LUFS,
true peak <=-1 dBTP), tepat 36,000 dtk.

Input : ~/workspace/suara-referensi/rehan-koper-seg/seg1..8.mp3
Output: ~/workspace/arza-gh-render/public/narasi-koper.mp3
Mux   : bila ~/workspace/episode-koper-video.mp4 ada (video
        track render Final720 tanpa narasi), otomatis mux ke
        ~/workspace/episode-koper.mp4 (video copy, audio AAC).
Sesudah jalan: cek tools/audio_qc_check.py pada
episode-koper.mp4; bila batas ucapan asli bergeser jauh dari
WORDS rencana, retime timeline.ts lalu render ulang video track.

SFX rencana naskah: resleting macet, baju menyembul, pegas
tutup mental, bantal terlontar, tutup bergetar, tali ditarik
berderit, klik terkunci, ding payoff.
Env override untuk uji: KOPER_SEG_DIR, KOPER_OUT, KOPER_VIDEO,
KOPER_MUX_OUT.
"""
import os
import subprocess
import sys

SEG_DIR = os.environ.get(
    "KOPER_SEG_DIR",
    os.path.expanduser("~/workspace/suara-referensi/rehan-koper-seg"))
OUT = os.environ.get(
    "KOPER_OUT",
    os.path.expanduser("~/workspace/arza-gh-render/public/narasi-koper.mp3"))
VIDEO = os.environ.get(
    "KOPER_VIDEO", os.path.expanduser("~/workspace/episode-koper-video.mp4"))
MUX_OUT = os.environ.get(
    "KOPER_MUX_OUT", os.path.expanduser("~/workspace/episode-koper.mp4"))
# mulai segmen per beat (hook..cta), pola ep26
SEG_STARTS = [0.12, 4.35, 9.35, 14.35, 19.35, 24.35, 29.35, 32.45]
TOTAL = 36.0

# (sumber lavfi, delay_ms, volume) — SFX sintesis di titik aksi
SFX = [
    # resleting macet + tutup memantul (hook)
    ("anoisesrc=duration=0.5:color=white:amplitude=0.6", 250, 0.10),
    ("sine=frequency=150:duration=0.3", 900, 0.12),
    ("sine=frequency=135:duration=0.3", 1750, 0.11),
    ("sine=frequency=150:duration=0.3", 2600, 0.12),
    # ditekan bertiga: desis baju menyembul + derit tutup
    ("anoisesrc=duration=2.4:color=pink:amplitude=0.5", 5000, 0.07),
    ("sine=frequency=92:duration=0.7", 5600, 0.10),
    ("sine=frequency=84:duration=0.7", 7200, 0.10),
    ("anoisesrc=duration=0.8:color=white:amplitude=0.5", 8400, 0.08),
    # tutup MENTAL 9,35: pegas + bantal/baju terlontar + gedebuk
    ("sine=frequency=520:duration=0.45", 9350, 0.16),
    ("anoisesrc=duration=1.4:color=pink:amplitude=0.8", 9400, 0.16),
    ("sine=frequency=120:duration=0.5", 10300, 0.18),
    ("anoisesrc=duration=0.7:color=pink:amplitude=0.5", 11800, 0.06),
    # duduk berdua: tutup bergetar + kaus kaki menyembul
    ("sine=frequency=98:duration=2.8", 15400, 0.07),
    ("anoisesrc=duration=1.2:color=pink:amplitude=0.5", 16800, 0.07),
    ("sine=frequency=110:duration=0.4", 18200, 0.09),
    # twist: bantal diangkat, tali ditarik berderit, klik
    ("anoisesrc=duration=1.0:color=pink:amplitude=0.5", 20000, 0.08),
    ("sine=frequency=76:duration=0.8", 21600, 0.11),
    ("sine=frequency=88:duration=0.8", 22600, 0.11),
    ("anoisesrc=duration=0.25:color=white:amplitude=0.9", 23300, 0.22),
    ("sine=frequency=880:duration=0.5", 23400, 0.10),
    # terkunci: tepukan tutup
    ("sine=frequency=160:duration=0.35", 25300, 0.16),
    ("sine=frequency=145:duration=0.35", 26100, 0.12),
    # payoff: angkat koper + ding
    ("anoisesrc=duration=0.8:color=pink:amplitude=0.5", 29600, 0.08),
    ("sine=frequency=1318:duration=1.1", 30500, 0.11),
    ("sine=frequency=1760:duration=0.9", 30900, 0.07),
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
