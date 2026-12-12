# Reels do Festival de Fatias (Gran Dooces × Churrasco Grego do Thiago)

4 vídeos 1080×1920 para Reels/Stories e tráfego pago. Roteiros e vozes em `roteiros.json`
(a fala usa grafia fonética: "Gran Dúces", "Kínder", "nutéla"; a tela mostra a grafia certa).

1. `src/` (fora do git): `video.mp4` e `img/*.webp` do festival (estão no artifact da landing, pasta `img/`).
2. `pip install edge-tts` e, no ambiente em nuvem, `cat /root/.ccr/ca-bundle.crt >> $(python3 -c "import certifi;print(certifi.where())")`.
3. `python3 tts.py` → locução por cena com o tempo de cada palavra.
4. `python3 montar.py` → fundos (ffmpeg), locução, trilha sintetizada (`musica.py`) e mixagem.
5. `CHROMIUM_PATH=/opt/pw-browsers/chromium RENDER_PROXY=$HTTPS_PROXY node overlay.mjs <id>` → `saida/<id>.mp4`
   (`--quadros 30,300` gera só prévias em `build/<id>/previa/`).
