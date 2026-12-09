# Sonido de marca de Joinder, sintetizado desde cero (sin samples).
# Firma: arpegio arcoíris de 6 notas (una por color del logo) que remata en
# dos notas que se juntan en un acorde, como los dos pines del logo.
# Uso: python3 sonido/joinder.py <carpeta de salida>
import sys, wave, numpy as np

SR = 48000
def nota(m):  # MIDI -> Hz
    return 440 * 2 ** ((m - 69) / 12)

def campana(f, dur, vol=1.0, brillo=1.0):
    t = np.arange(int(SR * dur)) / SR
    # Tono tipo campanita: fundamental + parciales inarmónicos suaves, ataque rápido, caída exponencial.
    x = np.sin(2 * np.pi * f * t) + 0.35 * brillo * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9) \
        + 0.18 * brillo * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 16) + 0.25 * np.sin(2 * np.pi * f * 2 * t)
    env = (1 - np.exp(-t * 900)) * np.exp(-t * 4.2)
    return vol * x * env

def mezcla(n, partes):
    out = np.zeros(n)
    for ini, señal in partes:
        a = int(ini * SR); b = min(n, a + len(señal)); out[a:b] += señal[: b - a]
    return out

def eco(x, ms=170, fb=0.32, veces=5):
    d = int(SR * ms / 1000); y = x.copy()
    for k in range(1, veces + 1):
        y[d * k:] += x[: len(x) - d * k] * (fb ** k)
    return y

def estereo(x, ancho=0.0):
    d = int(SR * 0.011)
    l = x.copy(); r = np.concatenate([np.zeros(d), x[:-d]]) if ancho else x.copy()
    return np.stack([l * (1 - ancho * 0.3) + r * ancho * 0.3, r * (1 - ancho * 0.3) + l * ancho * 0.3], 1)

def guardar(nombre, x):
    x = x / max(1e-9, np.abs(x).max()) * 0.85
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(nombre, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())

salida = sys.argv[1] if len(sys.argv) > 1 else "."

# 1) Logo sonoro (~2.6 s): arpegio pentatónico ascendente (rojo→violeta) y el «join»: dos notas que se juntan.
arp = [72, 74, 76, 79, 81, 84]          # Do Re Mi Sol La Do
partes = [(i * 0.065, campana(nota(m), 0.9, 0.55 + i * 0.05)) for i, m in enumerate(arp)]
t0 = 6 * 0.065 + 0.12
partes += [(t0, campana(nota(88), 1.9, 0.9)), (t0 + 0.11, campana(nota(91), 1.9, 0.9))]   # Mi y Sol: los dos pines
partes += [(t0 + 0.22, campana(nota(84), 2.0, 0.8, 0.6)), (t0 + 0.22, campana(nota(60), 2.0, 0.5, 0.2))]  # se juntan en Do
logo = eco(mezcla(int(SR * 2.9), partes), 150, 0.28, 4)
guardar(f"{salida}/joinder-logo.wav", estereo(logo, 1.0))

# 2) Like (~0.5 s): las dos notas del «join», cortitas.
like = mezcla(int(SR * 0.6), [(0, campana(nota(88), 0.45, 0.8)), (0.07, campana(nota(91), 0.5, 0.9))])
guardar(f"{salida}/joinder-like.wav", estereo(eco(like, 90, 0.2, 2), 0.6))
print("ok")
