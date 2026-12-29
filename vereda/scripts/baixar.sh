#!/usr/bin/env bash
# Baixa as fontes abertas. Uso: VEREDA_FONTES=/pasta ./baixar.sh
set -e
mkdir -p "${VEREDA_FONTES:?}"; cd "$VEREDA_FONTES"
for v in por_blj por_bsl por_onbv por_blt por_tft; do curl -s -o $v.json https://bible.helloao.org/api/$v/complete.json; done
[ -d step ] || git clone -q --depth 1 https://github.com/STEPBible/STEPBible-Data step
for f in ancient modern image; do curl -s -o $f.jsonl https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/main/data/$f.jsonl; done
curl -s -o xref.zip https://a.openbible.info/data/cross-references.zip && mkdir -p xref && unzip -qo xref.zip -d xref
curl -s -o en_pt.zip https://argos-net.com/v1/translate-en_pt-1_0.argosmodel && mkdir -p argos && unzip -qo en_pt.zip -d argos
