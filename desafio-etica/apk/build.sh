#!/bin/bash
# Gera o APK do Desafio Ética Gabaritada (WebView com a plataforma embutida).
# Precisa de: android-sdk-platform-23, build-tools (aapt, dx, zipalign, apksigner), Java e Node com Playwright.
set -e
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk
JAR=$SDK/platforms/android-23/android.jar
BT=$SDK/build-tools/debian
OUT=build
mkdir -p "$OUT/classes" "$OUT/assets/www/fotos"

# ícones (a partir do símbolo do app)
node icones.js

# conteúdo web: só a página e as fotos; o conteúdo pago vem do servidor depois do login
cp ../index.html "$OUT/assets/www/index.html"
cp ../fotos/*.webp "$OUT/assets/www/fotos/"
mkdir -p "$OUT/assets/www/fotos/bonecos" && cp ../fotos/bonecos/*.webp "$OUT/assets/www/fotos/bonecos/"

javac --release 8 -nowarn -classpath "$JAR" -d "$OUT/classes" src/br/com/liberofilho/etica48/*.java
"$BT/dx" --dex --output="$OUT/classes.dex" "$OUT/classes"

"$BT/aapt" package -f -M AndroidManifest.xml -S res -A "$OUT/assets" -I "$JAR" -F "$OUT/app.unsigned.apk"
( cd "$OUT" && "$BT/aapt" add app.unsigned.apk classes.dex >/dev/null )
"$BT/zipalign" -f 4 "$OUT/app.unsigned.apk" "$OUT/app.aligned.apk"

KS=etica48.keystore
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -alias etica48 -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass etica48app -keypass etica48app -dname "CN=Etica Gabaritada, O=Libero Filho, C=BR"
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:etica48app --key-pass pass:etica48app \
  --out "$OUT/EticaGabaritada.apk" "$OUT/app.aligned.apk"
"$BT/apksigner" verify "$OUT/EticaGabaritada.apk" && echo "APK pronto: apk/$OUT/EticaGabaritada.apk"
