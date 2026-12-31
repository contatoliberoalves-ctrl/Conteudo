#!/usr/bin/env python3
"""Som da vinheta (7 s, sintetizado): python3 som.py [vinheta|noite|sorriso|plantao]. Grava saida/<nome>.wav.

vinheta: sopro suave enquanto o dente se desenha, notas de harpa nas letras, sino quando o logo fecha e um toque quando
o telefone entra, sobre um acorde de fundo. As outras três seguem os tempos de cada cena do variacoes.html."""
import sys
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


def vinheta():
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


def sopro(ini, dur, de, ate, ganho, pan=(0, 0), forma=lambda p: np.sin(np.pi * p) ** 2):
    """Vento: ruído com a cor indo da frequência `de` à `ate` (Hz) e o lado indo de pan[0] a pan[1]."""
    n = int(dur * SR)
    p = np.linspace(0, 1, n)
    r = rng.standard_normal(n)
    faixas = [filtro(filtro(r, "high", f * .7), "low", min(f * 1.5, 20000)) for f in np.geomspace(de, ate, 6)]
    s = sum(f * np.clip(1 - np.abs(p * 5 - k), 0, 1) for k, f in enumerate(faixas)) * forma(p) * ganho
    i, lado = int(ini * SR), (np.linspace(*pan, n) + 1) * np.pi / 4
    m = min(n, N - i)
    mix[i : i + m, 0] += (s * np.cos(lado))[:m]
    mix[i : i + m, 1] += (s * np.sin(lado))[:m]


def marimba(f, dur=.9):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .32 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 17) + .12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 40)
    return s * np.minimum(t / .002, 1)


def baque(f, dur=.9, cai=.55, queda=5.0):
    """Tambor grave: a altura escorrega de f para f·cai."""
    t = np.arange(int(dur * SR)) / SR
    alt = f * (cai + (1 - cai) * np.exp(-t * 16))
    s = np.sin(2 * np.pi * np.cumsum(alt) / SR) * np.exp(-t * queda)
    return (s + .22 * filtro(rng.standard_normal(len(t)), "low", 900) * np.exp(-t * 60)) * np.minimum(t / .002, 1)


def metais(fs, dur, queda=3.0, brilho=2600):
    """Acorde de metais: serras desafinadas, mais claras no ataque."""
    t = np.arange(int(dur * SR)) / SR
    cru = sum(2 * ((f * d * t + k * .37) % 1) - 1 for k, f in enumerate(fs) for d in (.996, 1.0, 1.004)) / (3 * len(fs))
    claro, fosco = filtro(cru, "low", brilho), filtro(cru, "low", 700)
    e = np.exp(-t * 7)
    return (claro * e + fosco * (1 - e)) * np.minimum(t / .012, 1) * np.exp(-t * queda) * np.clip((dur - t) / .08, 0, 1)


def fundo(fs, ini, cheio, fim, ganho, corte=1500):
    """Cama de senos que entra devagar e some no fim."""
    e = np.clip((T - ini) / cheio, 0, 1) ** 1.5 * np.clip((fim - T) / 1.6, 0, 1)
    for f, a in fs:
        for lado, desv in ((0, .9985), (1, 1.0015)):
            mix[:, lado] += filtro((np.sin(2 * np.pi * f * desv * T) + .25 * np.sin(4 * np.pi * f * desv * T)) * e, "low", corte) * a * ganho


def noite():
    # ré maior: a poeira tilinta cada vez mais junta, a luz acende o logo e a caneta escreve
    fundo(((73.42, .6), (110, .45), (146.83, .4), (220, .22), (369.99, .16), (440, .12)), 0, 2.2, DUR, .12)
    escala = np.array([1174.66, 1318.51, 1479.98, 1760, 1975.53, 2349.32, 2637.02, 2959.96])
    for i in range(150):
        q = (i / 149) ** .6
        soma(sino(rng.choice(escala), .5, queda=7), .08 + 2.05 * q + rng.uniform(-.03, .03), pan=rng.uniform(-1, 1) * (1 - .8 * q), ganho=rng.uniform(.004, .016) * (.45 + .55 * q))
    sopro(.35, 1.95, 300, 5200, .06, (-.5, .2), lambda p: p ** 2.6 * np.clip((1 - p) / .08, 0, 1))
    soma(baque(92, 1.7, .5, 2.6), 2.28, ganho=.34)
    for f, a, p in ((587.33, .13, -.3), (880, .11, .3), (1174.66, .08, 0), (1479.98, .05, -.5)):
        soma(sino(f, 3.4, queda=1.5), 2.28, pan=p, ganho=a)
    sopro(2.42, .95, 5200, 9500, .02, (-.2, .6))
    for i in range(13):
        soma(sino(escala[i % 8] * (1 + i // 8), .6, queda=6), 2.46 + i * .068, pan=-.2 + i * .06, ganho=.016)
    soma(sino(2349.32, 1.8, queda=3), 3.36, pan=.5, ganho=.05)
    for q, f, p in ((3.34, 440, -.3), (3.5, 587.33, 0), (3.68, 739.99, .3)):
        soma(harpa(f, 2.0), q, pan=p, ganho=.12)
    sopro(4.35, 1.05, 3500, 9000, .008, (-.6, .6))
    for q, f, p in ((4.3, 2959.96, .4), (5.75, 2349.32, -.5), (6.35, 2959.96, .1)):
        soma(sino(f, 1.2, queda=5), q, pan=p, ganho=.022)


def sorriso():
    # dó maior, marimba: encaixe, uma nota por letra, o sorriso sobe e o telefone toca
    sopro(.02, .42, 500, 2600, .09, (0, 0), lambda p: p ** 1.6 * np.clip((1 - p) / .06, 0, 1))
    soma(baque(170, .5, .4, 9), .46, ganho=.42)
    for f, p in ((261.63, -.2), (392, .2), (523.25, 0)):
        soma(marimba(f), .46, pan=p, ganho=.16)
    for i, f in enumerate((2093, 2637.02, 3135.96, 4186.01)):
        soma(sino(f, 1.0, queda=5), .84 + i * .045, pan=.2 + i * .12, ganho=.034)
    sopro(1.24, .5, 2600, 500, .05, (0, -.3))
    for i, f in enumerate((523.25, 587.33, 659.26, 783.99, 880, 1046.5)):
        soma(marimba(f), 1.55 + i * .055, pan=-.5 + i * .2, ganho=.2)
    for f in (783.99, 1318.51):
        soma(marimba(f, 1.2), 2.03, pan=.3, ganho=.17)
    n = int(.55 * SR)
    p = np.linspace(0, 1, n)
    soma(np.sin(2 * np.pi * np.cumsum(196 * 2 ** (1.6 * p)) / SR) * np.sin(np.pi * p) ** 1.5, 2.14, ganho=.07)
    sopro(2.12, .6, 400, 2400, .045, (-.3, .3))
    soma(baque(131, .7, .5, 7), 2.6, ganho=.26)
    for f, q in ((261.63, -.4), (329.63, 0), (392, .4), (659.26, .2)):
        soma(marimba(f, 1.4), 2.6, pan=q, ganho=.13)
    fundo(((130.81, .5), (196, .35), (329.63, .22), (392, .2), (587.33, .1)), 2.5, .9, DUR, .085)
    for ini, a in ((2.92, .05), (4.35, .03), (5.75, .024)):  # telefone tocando
        for i in range(9):
            soma(sino((1318.51, 1567.98)[i % 2], .35, queda=9), ini + i * .058, pan=.1, ganho=a * (1 - i / 14))
    for i in range(15):  # algarismos girando
        soma(marimba(1567.98 + 70 * (i % 4), .12), 2.94 + i * .045, pan=-.5 + i / 14, ganho=.026)
    for q, f in ((3.72, 783.99), (3.86, 880), (4.0, 1046.5)):
        soma(marimba(f, 1.3), q, pan=.1, ganho=.13)
    for q, f in ((5.2, 3135.96), (6.15, 2637.02)):
        soma(sino(f, 1.0, queda=5), q, pan=.4, ganho=.018)


def plantao():
    # ré maior, 132 bpm: barras cruzando, tambores nas batidas e metais quando o logo e o telefone chegam
    b = 60 / 132
    for i in range(5):
        sopro(.0 + i * .035, .42, 700, 4200, .055, (-.9, .9) if i % 2 else (.6, -.9))
    for k, f, a in ((1, 98, .36), (1.5, 82, .46), (3, 98, .36), (3.5, 73.42, .24), (4, 82, .48), (5.5, 73.42, .24), (6, 82, .5)):
        soma(baque(f * 1.3, 1.1, .62, 4.2), k * b, ganho=a)
    D = 146.83
    for k, fs, dur, a in ((1, (1, 1.5, 2), .3, .3), (1.5, (1, 1.5, 2, 2.5198), .42, .34), (3, (.8909, 1.3348, 1.7818, 2.2449), .3, .34), (4, (.7492, 1.4983, 1.8877, 2.2449), .8, .42), (6, (1, 1.5, 2, 2.5198, 2.9966, 4), 2.9, .46)):
        soma(metais([D * f for f in fs], dur, 1.5 if dur > 2 else 3.4), k * b, ganho=a)
    fundo(((73.42, .5), (146.83, .42), (220, .3), (369.99, .2), (440, .16)), 6 * b - .1, .5, DUR, .13)
    for i in range(1, 56):  # teletipo: semicolcheias que vão sumindo
        f = (587.33, 880, 1174.66, 880)[i % 4]
        soma(harpa(f, .32), i * b / 4, pan=.55 if i % 2 else -.55, ganho=(.06 if i % 4 else .085) * (1 if i < 24 else max(0, 1 - (i - 24) / 34)))
        soma(filtro(rng.standard_normal(int(.018 * SR)), "high", 5000) * np.linspace(1, 0, int(.018 * SR)), i * b / 4, pan=.2, ganho=.022 * (1 if i < 24 else max(0, 1 - (i - 24) / 16)))
    for i in range(6):
        soma(marimba(587.33 * (1, 1.1225, 1.2599, 1.4983, 1.6818, 2)[i], .3), 2 * b + i * b / 8, pan=-.5 + i * .2, ganho=.13)
    sopro(3 * b - .26, .3, 900, 5200, .09, (.9, 0), lambda p: p ** 2 * np.clip((1 - p) / .1, 0, 1))
    sopro(4 * b - .28, .32, 700, 4600, .1, (.9, -.2), lambda p: p ** 2 * np.clip((1 - p) / .1, 0, 1))
    sopro(5 * b, b, 400, 6000, .05, (0, 0), lambda p: p ** 3 * np.clip((1 - p) / .05, 0, 1))
    for f, p in ((1174.66, -.3), (1760, .3), (2349.32, 0)):
        soma(sino(f, 3.0, queda=1.8), 6 * b, pan=p, ganho=.05)


NOME = sys.argv[1] if len(sys.argv) > 1 else "vinheta"
{"vinheta": vinheta, "noite": noite, "sorriso": sorriso, "plantao": plantao}[NOME]()
# sala: eco difuso curto
t = np.arange(int(1.8 * SR)) / SR
for lado in (0, 1):
    resp = filtro(rng.standard_normal(len(t)) * np.exp(-t * 3.4), "low", 5200)
    resp[: int(.012 * SR)] = 0
    mix[:, lado] += fftconvolve(mix[:, lado], resp, mode="full")[:N] * .018
mix *= np.clip((DUR - T) / .5, 0, 1)[:, None]
if NOME != "vinheta":  # segura os picos para as três ficarem no volume da vinheta original
    mix = np.tanh(mix / np.sqrt((mix**2).mean()) * {"noite": .19, "sorriso": .18, "plantao": .19}[NOME])
mix *= 10 ** (-3.5 / 20) / np.abs(mix).max()
destino = Path(__file__).resolve().parent / "saida" / f"{NOME}.wav"
destino.parent.mkdir(exist_ok=True)
with wave.open(str(destino), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("som:", destino.name, f"{DUR:.0f} s, pico {20 * np.log10(np.abs(mix).max()):.1f} dBFS, RMS {20 * np.log10(np.sqrt((mix ** 2).mean())):.1f} dBFS")
