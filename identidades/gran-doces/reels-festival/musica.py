"""Trilha natalina sintetizada (sem direitos de terceiros): sinos em arpejo,
baixo, bumbo leve, chocalho e guizos. Uso: python3 musica.py <segundos> <saida.wav>"""
import sys, wave
import numpy as np

SR = 48000
BPM = 118
B = 60 / BPM
rng = np.random.default_rng(7)


def nota(n):  # número MIDI -> Hz
    return 440 * 2 ** ((n - 69) / 12)


def sino(f, d, amp):
    t = np.arange(int(d * SR)) / SR
    env = np.exp(-t * 5.5)
    s = (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9)
         + .25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 14))
    a = np.minimum(1, t / .004)
    return s * env * a * amp


def pluck(f, d, amp):
    t = np.arange(int(d * SR)) / SR
    s = np.sign(np.sin(2 * np.pi * f * t)) * .3 + np.sin(2 * np.pi * f * t)
    return s * np.exp(-t * 4) * np.minimum(1, t / .01) * amp


def bumbo(amp):
    t = np.arange(int(.35 * SR)) / SR
    f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * amp


def ruido(d, amp, decai, alto=True):
    n = rng.standard_normal(int(d * SR))
    if alto:
        n = np.diff(n, prepend=0)
        n = np.diff(n, prepend=0)
    t = np.arange(len(n)) / SR
    return n * np.exp(-t * decai) * amp


def main(dur, out):
    L = int((dur + 1) * SR)
    mix = np.zeros(L)

    def put(sig, t0):
        i = int(t0 * SR)
        if i >= L:
            return
        sig = sig[:L - i]
        mix[i:i + len(sig)] += sig

    # C - Am - F - G (I vi IV V), um acorde por compasso
    acordes = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
    baixos = [36, 33, 29, 31]
    melodia = [[72, 76, 79, 76, 74, 76, 72, 67], [69, 72, 76, 72, 71, 72, 69, 64],
               [65, 69, 72, 77, 76, 72, 69, 72], [67, 71, 74, 79, 77, 74, 71, 74]]
    compasso = 4 * B
    k = 0
    while k * compasso < dur + compasso:
        t0 = k * compasso
        a = k % 4
        for i, n in enumerate(melodia[a]):  # arpejo de sinos em colcheias
            put(sino(nota(n), 1.2, .16 if i % 2 == 0 else .11), t0 + i * B / 2)
        for b in range(4):  # baixo + bumbo
            put(pluck(nota(baixos[a]), B * .9, .22), t0 + b * B)
            put(bumbo(.5 if b % 2 == 0 else .35), t0 + b * B)
            put(ruido(.06, .05, 60), t0 + b * B + B / 2)  # chocalho
            put(ruido(.05, .03, 70), t0 + b * B + B / 4 * 3)
        for b in (1, 3):  # guizo no contratempo
            for j in range(4):
                put(ruido(.05, .05, 45), t0 + b * B + j * .025)
        for n in acordes[a]:  # cama de acorde suave
            tt = np.arange(int(compasso * SR)) / SR
            put(np.sin(2 * np.pi * nota(n) * tt) * .035 * np.minimum(1, tt / .3) * np.minimum(1, (compasso - tt) / .3), t0)
        k += 1

    # brilho no começo
    for i, n in enumerate([84, 88, 91, 96]):
        put(sino(nota(n), 1.5, .12), i * .06)
    mix = mix[:int(dur * SR)]
    fade = int(1.2 * SR)
    mix[-fade:] *= np.linspace(1, 0, fade)
    mix /= np.max(np.abs(mix)) + 1e-9
    mix *= .9
    w = wave.open(out, 'wb')
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
    w.close()


main(float(sys.argv[1]), sys.argv[2])
