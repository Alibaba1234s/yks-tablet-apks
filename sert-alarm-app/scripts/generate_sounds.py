#!/usr/bin/env python3
"""
Synthesizes 11 high-impact extreme offline alarm sounds + 1 clean timer chime
for Sert Alarm (com.sertalarm.app) and encodes them to compact OGG Vorbis files.

All tracks are mastered to high perceived loudness (targeting 1-4 kHz speaker
presence, tanh soft saturation, brickwall -0.3 dBFS peak limiting, seamless loops).
"""

import array
import math
import os
import subprocess
import tempfile
import wave

SAMPLE_RATE = 44100
TWO_PI = 2.0 * math.pi
OUT_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "app", "src", "main", "res", "raw"
)


def soft_clip(x: float, drive: float = 2.4) -> float:
    return math.tanh(x * drive)


def saw(phase: float) -> float:
    # Band-friendly rich sawtooth from phase in radians
    frac = (phase / TWO_PI) % 1.0
    return 2.0 * frac - 1.0


def square(phase: float) -> float:
    return 1.0 if math.sin(phase) >= 0.0 else -1.0


def master_and_loop(samples: list[float], drive: float = 2.2, target_peak: float = 0.96, is_gentle: bool = False) -> list[float]:
    n = len(samples)
    # Remove DC offset
    mean = sum(samples) / max(1, n)
    out = [s - mean for s in samples]

    if not is_gentle:
        # Normalize before saturation so drive behaves consistently
        rms = math.sqrt(sum(s * s for s in out) / max(1, n))
        if rms > 1e-6:
            scale = 0.55 / rms
            out = [soft_clip(s * scale, drive) for s in out]
    else:
        peak = max((abs(s) for s in out), default=1.0)
        if peak > 1e-6:
            out = [s * (0.85 / peak) for s in out]

    # Seamless crossfade at loop boundary (last 20 ms blended into first 20 ms)
    fade = min(int(SAMPLE_RATE * 0.02), n // 10)
    if fade > 0:
        for i in range(fade):
            w = i / fade
            out[i] = out[i] * w + out[n - fade + i] * (1.0 - w)
        out = out[: n - fade]

    # Final brickwall peak normalization
    peak = max((abs(s) for s in out), default=1.0)
    if peak > 1e-6:
        gain = target_peak / peak
        out = [max(-0.99, min(0.99, s * gain)) for s in out]
    return out


def write_ogg(filename: str, samples: list[float], quality: str = "3") -> str:
    os.makedirs(OUT_DIR, exist_ok=True)
    ogg_path = os.path.join(OUT_DIR, filename)
    pcm = array.array("h", (int(max(-1.0, min(1.0, s)) * 32767.0) for s in samples))
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        wav_path = tf.name
    try:
        with wave.open(wav_path, "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(SAMPLE_RATE)
            wf.writeframes(pcm.tobytes())
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", wav_path, "-c:a", "libvorbis", "-q:a", quality, ogg_path],
            check=True
        )
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)
    return ogg_path


def gen_ambulance() -> list[float]:
    dur = 4.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    ph1 = ph2 = ph3 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        if t < 2.2:
            # TR/EU sharp Hi-Lo (670 Hz <-> 890 Hz every 0.44s)
            step = int(t / 0.44) % 2
            freq = 670.0 if step == 0 else 890.0
        else:
            # Urgent rising/falling Wail sweep
            u = (t - 2.2) / 1.8
            freq = 620.0 + 980.0 * math.sin(math.pi * u) ** 1.3
        ph1 += TWO_PI * freq / SAMPLE_RATE
        ph2 += TWO_PI * (freq * 2.0) / SAMPLE_RATE
        ph3 += TWO_PI * (freq * 3.0) / SAMPLE_RATE
        s = (
            0.55 * math.sin(ph1)
            + 0.35 * saw(ph1)
            + 0.30 * math.sin(ph2)
            + 0.40 * math.sin(ph3)
            + 0.20 * square(ph1)
        )
        samples[i] = s
    return master_and_loop(samples, drive=2.6)


def gen_alien() -> list[float]:
    dur = 4.8
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    ph_horn = ph_horn2 = ph_ufo = ph_mod = ph_laser = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        # War of the Worlds horn blasts (0..2.1s) + eerie alien laser sweep (2.1..4.8s)
        horn_env = 0.0
        if t < 2.3:
            horn_env = min(1.0, t / 0.12) * (1.0 if t < 1.9 else max(0.0, (2.3 - t) / 0.4))
        elif 2.5 < t < 4.6:
            horn_env = 0.65 * min(1.0, (t - 2.5) / 0.15) * (1.0 if t < 4.2 else max(0.0, (4.6 - t) / 0.4))

        horn_freq = 82.0 - 10.0 * math.sin(TWO_PI * t / 4.8)
        ph_horn += TWO_PI * horn_freq / SAMPLE_RATE
        ph_horn2 += TWO_PI * (horn_freq * 1.012) / SAMPLE_RATE
        # Speaker-audible brassy alien overtones
        horn = (
            0.40 * saw(ph_horn)
            + 0.35 * saw(ph_horn2)
            + 0.45 * math.sin(ph_horn * 3.0)
            + 0.40 * math.sin(ph_horn * 6.0)
            + 0.35 * math.sin(ph_horn * 11.0)
            + 0.30 * math.sin(ph_horn * 19.0)
        ) * horn_env

        # Piercing alien UFO FM warble + downward laser zaps
        ph_mod += TWO_PI * (14.0 + 8.0 * math.sin(TWO_PI * t * 1.2)) / SAMPLE_RATE
        ufo_freq = 1750.0 + 950.0 * math.sin(TWO_PI * t * 1.5) + 420.0 * math.sin(ph_mod)
        ph_ufo += TWO_PI * ufo_freq / SAMPLE_RATE
        ufo_env = 0.55 + 0.45 * math.sin(TWO_PI * t * 2.5) ** 2

        # Sharp laser chirp every 0.6s
        lt = t % 0.6
        laser_env = math.exp(-lt * 10.0) if lt < 0.35 else 0.0
        laser_freq = 3700.0 - 2900.0 * (lt / 0.35)
        ph_laser += TWO_PI * max(300.0, laser_freq) / SAMPLE_RATE
        laser = (0.65 * math.sin(ph_laser) + 0.35 * square(ph_laser)) * laser_env

        samples[i] = 0.85 * horn + 0.65 * math.sin(ph_ufo) * ufo_env + 0.70 * laser
    return master_and_loop(samples, drive=2.8)


def gen_air_raid() -> list[float]:
    dur = 6.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    ph1 = ph2 = ph3 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        u = t / dur
        # Steep rise (0..0.48), hold peak (0.48..0.60), dramatic fall (0.60..1.0)
        if u < 0.48:
            curve = (u / 0.48) ** 0.85
        elif u < 0.60:
            curve = 1.0
        else:
            curve = (1.0 - (u - 0.60) / 0.40) ** 1.1
        freq = 360.0 + 920.0 * curve
        ph1 += TWO_PI * freq / SAMPLE_RATE
        ph2 += TWO_PI * (freq * 1.015) / SAMPLE_RATE
        ph3 += TWO_PI * (freq * 2.0) / SAMPLE_RATE
        samples[i] = (
            0.50 * saw(ph1)
            + 0.45 * saw(ph2)
            + 0.45 * math.sin(ph3)
            + 0.30 * math.sin(ph1 * 3.0)
        )
    return master_and_loop(samples, drive=2.6)


def gen_fire_alarm() -> list[float]:
    dur = 3.2
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    bell_partials = [1840.0, 2670.0, 3410.0, 4390.0, 5210.0]
    for i in range(n):
        t = i / SAMPLE_RATE
        if t < 1.8:
            # 20 Hz metallic school/building fire bell strikes
            strike_t = t % 0.05
            env = math.exp(-strike_t * 28.0)
            bell = sum(
                (1.0 / (1.0 + 0.25 * idx)) * math.sin(TWO_PI * f * t + idx * 0.7)
                for idx, f in enumerate(bell_partials)
            )
            samples[i] = bell * (0.35 + 0.85 * env)
        else:
            # Piercing Temporal-3 smoke detector buzzer (3150 Hz + harmonics)
            lt = t - 1.8
            beep_on = (lt % 0.35) < 0.24
            if beep_on:
                s = (
                    0.65 * math.sin(TWO_PI * 3150.0 * t)
                    + 0.35 * square(TWO_PI * 3150.0 * t)
                    + 0.25 * math.sin(TWO_PI * 1575.0 * t)
                )
                samples[i] = s
            else:
                samples[i] = 0.0
    return master_and_loop(samples, drive=2.8)


def gen_police() -> list[float]:
    dur = 4.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    ph = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        if t < 2.2:
            # Rapid Yelp (3.6 Hz sweep 620..1680 Hz)
            sweep = 0.5 - 0.5 * math.cos(TWO_PI * 3.6 * t)
            freq = 620.0 + 1060.0 * sweep
        else:
            # Hyper-fast Phaser (11.5 Hz sweep 750..1850 Hz)
            sweep = (t * 11.5) % 1.0
            freq = 750.0 + 1100.0 * (1.0 - abs(2.0 * sweep - 1.0))
        ph += TWO_PI * freq / SAMPLE_RATE
        samples[i] = 0.50 * saw(ph) + 0.45 * math.sin(ph) + 0.35 * math.sin(ph * 2.0) + 0.25 * square(ph)
    return master_and_loop(samples, drive=2.7)


def gen_submarine() -> list[float]:
    dur = 3.6
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    ph = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        # Two loud "AHOOGA" blasts per loop (0..1.55s and 1.8..3.35s)
        lt = t % 1.8
        if lt < 1.50:
            u = lt / 1.50
            if u < 0.22:
                freq = 210.0 + 380.0 * (u / 0.22)
            elif u < 0.62:
                freq = 590.0 + 25.0 * math.sin(TWO_PI * 18.0 * lt)
            else:
                freq = 590.0 - 380.0 * ((u - 0.62) / 0.38)
            env = min(1.0, lt / 0.03) * min(1.0, (1.50 - lt) / 0.06)
            ph += TWO_PI * freq / SAMPLE_RATE
            s = (
                0.45 * saw(ph)
                + 0.40 * square(ph)
                + 0.40 * math.sin(ph * 3.0)
                + 0.30 * math.sin(ph * 5.0)
            ) * env
            samples[i] = s
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=3.0)


def gen_eas_alert() -> list[float]:
    dur = 4.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        # 3 sharp Attention bursts + 1 sustained dissonant dual-tone shock (853 Hz + 960 Hz)
        if t < 1.2:
            on = (t % 0.4) < 0.28
        elif t < 3.65:
            on = True
        else:
            on = False
        if on:
            s = (
                0.50 * math.sin(TWO_PI * 853.0 * t)
                + 0.50 * math.sin(TWO_PI * 960.0 * t)
                + 0.25 * math.sin(TWO_PI * 1706.0 * t)
                + 0.25 * math.sin(TWO_PI * 1920.0 * t)
                + 0.20 * square(TWO_PI * 853.0 * t)
            )
            samples[i] = s
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=2.6)


def gen_airhorn() -> list[float]:
    dur = 3.2
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    # Classic triple stadium airhorn: short, short, long!
    blasts = [(0.05, 0.38), (0.50, 0.83), (0.98, 2.75)]
    freqs = [392.0, 493.88, 587.33, 784.0, 1174.66]
    for i in range(n):
        t = i / SAMPLE_RATE
        env = 0.0
        pitch_bend = 1.0
        for start, end in blasts:
            if start <= t <= end:
                lt = t - start
                rem = end - t
                env = min(1.0, lt / 0.015) * min(1.0, rem / 0.04)
                # Slight brass pitch scoop at attack
                pitch_bend = 0.94 + 0.06 * min(1.0, lt / 0.045)
                break
        if env > 0.0:
            s = 0.0
            for idx, f in enumerate(freqs):
                f_b = f * pitch_bend
                s += (0.35 / (1.0 + 0.15 * idx)) * (saw(TWO_PI * f_b * t) + 0.7 * math.sin(TWO_PI * f_b * 2.0 * t))
            samples[i] = s * env
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=3.1)


def gen_twin_bell() -> list[float]:
    dur = 3.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    modes = [2080.0, 2970.0, 3910.0, 4820.0, 6150.0]
    for i in range(n):
        t = i / SAMPLE_RATE
        # 0.9s intense ring, 0.1s breath, repeat 3x
        lt = t % 1.0
        gate = 1.0 if lt < 0.88 else 0.0
        if gate > 0.0:
            # 24 Hz hammer clapper
            hit_t = lt % (1.0 / 24.0)
            hit_env = 0.40 + 0.60 * math.exp(-hit_t * 36.0)
            ring = sum(
                (1.0 / (1.0 + 0.22 * k)) * math.sin(TWO_PI * m * t + k * 1.1)
                for k, m in enumerate(modes)
            )
            samples[i] = ring * hit_env
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=2.6)


def gen_sonic_pulse() -> list[float]:
    dur = 3.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        # Fast alternating high-sensitivity bursts (2650 Hz / 3550 Hz) + sweeping chirp
        slot = int(t / 0.125) % 8
        lt = t % 0.125
        if slot in (0, 1, 2, 4, 5, 6) and lt < 0.095:
            freq = 2650.0 if slot % 2 == 0 else 3550.0
            env = min(1.0, lt / 0.004) * min(1.0, (0.095 - lt) / 0.006)
            samples[i] = (
                0.70 * math.sin(TWO_PI * freq * t)
                + 0.35 * square(TWO_PI * freq * t)
                + 0.25 * math.sin(TWO_PI * (freq * 0.5) * t)
            ) * env
        elif slot == 7 and lt < 0.11:
            freq = 2200.0 + 1800.0 * (lt / 0.11)
            samples[i] = 0.85 * math.sin(TWO_PI * freq * t)
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=2.5)


def gen_factory_klaxon() -> list[float]:
    dur = 3.6
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        # Heavy industrial klaxon: 0.65s blast / 0.25s silence (4 cycles)
        lt = t % 0.90
        if lt < 0.65:
            env = min(1.0, lt / 0.02) * min(1.0, (0.65 - lt) / 0.03)
            # Gritty industrial chord 310 + 322 Hz beating + sharp harmonics
            s = (
                0.45 * saw(TWO_PI * 310.0 * t)
                + 0.45 * saw(TWO_PI * 322.0 * t)
                + 0.40 * square(TWO_PI * 620.0 * t)
                + 0.35 * math.sin(TWO_PI * 1240.0 * t)
                + 0.35 * math.sin(TWO_PI * 2170.0 * t)
            ) * env
            samples[i] = s
        else:
            samples[i] = 0.0
    return master_and_loop(samples, drive=3.2)


def gen_timer_chime() -> list[float]:
    dur = 3.0
    n = int(dur * SAMPLE_RATE)
    samples = [0.0] * n
    notes = [
        (0.05, 1046.50),  # C6
        (0.28, 1318.51),  # E6
        (0.51, 1567.98),  # G6
        (0.76, 2093.00),  # C7
    ]
    for i in range(n):
        t = i / SAMPLE_RATE
        s = 0.0
        for start, freq in notes:
            if t >= start:
                dt = t - start
                env = min(1.0, dt / 0.008) * math.exp(-dt * 2.8)
                s += (
                    0.70 * math.sin(TWO_PI * freq * dt)
                    + 0.20 * math.sin(TWO_PI * freq * 2.0 * dt) * math.exp(-dt * 4.5)
                    + 0.10 * math.sin(TWO_PI * freq * 3.0 * dt) * math.exp(-dt * 6.0)
                ) * env
        samples[i] = s
    return master_and_loop(samples, target_peak=0.88, is_gentle=True)


def main() -> None:
    generators = [
        ("sound_ambulance.ogg", gen_ambulance),
        ("sound_alien.ogg", gen_alien),
        ("sound_air_raid.ogg", gen_air_raid),
        ("sound_fire_alarm.ogg", gen_fire_alarm),
        ("sound_police.ogg", gen_police),
        ("sound_submarine.ogg", gen_submarine),
        ("sound_eas_alert.ogg", gen_eas_alert),
        ("sound_airhorn.ogg", gen_airhorn),
        ("sound_twin_bell.ogg", gen_twin_bell),
        ("sound_sonic_pulse.ogg", gen_sonic_pulse),
        ("sound_factory_klaxon.ogg", gen_factory_klaxon),
        ("sound_timer_chime.ogg", gen_timer_chime),
    ]
    total_bytes = 0
    for fname, fn in generators:
        samples = fn()
        path = write_ogg(fname, samples)
        size = os.path.getsize(path)
        total_bytes += size
        print(f"Generated {fname:26s} {size / 1024.0:6.1f} KB")
    print(f"Total sound pack size: {total_bytes / 1024.0:.1f} KB ({len(generators)} files)")


if __name__ == "__main__":
    main()
