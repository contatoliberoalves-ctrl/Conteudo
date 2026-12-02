#!/usr/bin/env python3
"""Som da vinheta (7 s, sintetizado): sopro suave enquanto o dente se desenha, notas de harpa nas letras,
sino quando o logo fecha e um toque quando o telefone entra, sobre um acorde de fundo. Grava saida/vinheta.wav."""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR, DUR = 48000, 7.0
N = int(SR * DUR)
T = np.arange(N) / SR
rng = np.random.default_rng(11)
mix = np.zeros((N, 2))


def soma(sinal, inicio, pan=0.0, ganho=1.0):
    i = int(inicio * SR)
    s = sinal[: max(0, N - i)]
    mix[i : i + len(s), 0] += s * ganho * np.cos((pan + 1) * np.pi / 4)
    mix[i : i + len(s), 1] += s * ganho * np.sin((pan + 1) * np.pi / 4)


def sino(f, dur, parciais=((1, 1.0), (2.0, .5), (2.76, .3), (5.4, .16), (8.9, .07)), queda=3.2):
    t = np.arange(int(dur * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * queda * (1 + .35 * k)) for k, a in parciais)
    return s * np.minimum(t / .004, 1)


def harpa(f, dur=1.6):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 * np.exp(-t * (2.4 + 1.3 * k)) for k in range(1, 7))
    return s * np.minimum(t / .003, 1)


def filtro(x, tipo, corte):
    return sosfilt(butter(2, corte, tipo, fs=SR, output="sos"), x)


# acorde de fundo (lá maior), entrando devagar
env = np.clip((T - .2) / 1.6, 0, 1) ** 1.5 * np.clip((DUR - .15 - T) / 1.9, 0, 1)
for f, a in ((110, .5), (220, .42), (329.63, .3), (554.37, .2), (659.26, .12)):
    for lado, desv in ((0, .9985), (1, 1.0015)):
        mix[:, lado] += filtro((np.sin(2 * np.pi * f * desv * T) + .25 * np.sin(4 * np.pi * f * desv * T)) * env, "low", 1500) * a * .11
# sopro do traço: ruído filtrado que cresce e some, indo da esquerda para a direita
t = np.arange(int(1.5 * SR)) / SR
ruido = filtro(filtro(rng.standard_normal(len(t)), "high", 500), "low", 3800)
forma = np.sin(np.pi * np.clip(t / 1.5, 0, 1)) ** 2
i0 = int(.2 * SR)
pan = np.linspace(-.6, .6, len(t))
mix[i0 : i0 + len(t), 0] += ruido * forma * .05 * np.cos((pan + 1) * np.pi / 4)
mix[i0 : i0 + len(t), 1] += ruido * forma * .05 * np.sin((pan + 1) * np.pi / 4)
# harpa: uma nota por letra dourada
for i, f in enumerate((440.0, 554.37, 659.26, 880.0, 1108.73, 1318.51)):
    soma(harpa(f), 1.4 + i * .075, pan=-.5 + i * .2, ganho=.11)
# brilho da escrita e sino do logo completo
soma(filtro(rng.standard_normal(int(.9 * SR)), "high", 6500) * np.sin(np.pi * np.linspace(0, 1, int(.9 * SR))) ** 2, 2.0, pan=.3, ganho=.012)
soma(sino(880.0, 3.2), 2.82, pan=-.15, ganho=.16)
soma(sino(1318.51, 3.0), 2.9, pan=.2, ganho=.1)
# toque do telefone e brilho final
soma(sino(1760.0, 1.2, queda=6.0), 3.12, pan=0, ganho=.07)
soma(sino(2637.02, 1.4, queda=5.0), 3.85, pan=.35, ganho=.035)
soma(sino(3520.0, 1.4, queda=5.0), 4.1, pan=-.3, ganho=.028)
# sala: eco difuso curto
t = np.arange(int(1.8 * SR)) / SR
for lado in (0, 1):
    resp = filtro(rng.standard_normal(len(t)) * np.exp(-t * 3.4), "low", 5200)
    resp[: int(.012 * SR)] = 0
    mix[:, lado] += fftconvolve(mix[:, lado], resp, mode="full")[:N] * .018
mix *= np.clip((DUR - T) / .5, 0, 1)[:, None]
mix *= 10 ** (-3.5 / 20) / np.abs(mix).max()
destino = Path(__file__).resolve().parent / "saida" / "vinheta.wav"
destino.parent.mkdir(exist_ok=True)
with wave.open(str(destino), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("som:", destino.name, f"{DUR:.0f} s, pico {20 * np.log10(np.abs(mix).max()):.1f} dBFS, RMS {20 * np.log10(np.sqrt((mix ** 2).mean())):.1f} dBFS")
