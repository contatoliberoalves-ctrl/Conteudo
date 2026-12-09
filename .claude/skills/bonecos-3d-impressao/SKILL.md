---
name: bonecos-3d-impressao
description: Cria bonecos e miniaturas personalizados para impressora 3D (de foto, desenho ou descrição) com malha consertada, escala certa, base e checagem de partes finas e saliências antes de fatiar. Use ao pedir boneco, action figure, miniatura, chibi, topo de bolo, chaveiro de personagem, STL ou 3MF de figura.
---

# Bonecos personalizados para impressão 3D

## Por que antes dava erro ou ficava feio
1. **Ferramenta errada para forma orgânica.** OpenSCAD/CadQuery (cubos, cilindros, esferas) servem para peças mecânicas. Boneco feito de primitivas fica "robô de bolinhas". Rosto, cabelo e roupa precisam vir de um **gerador de imagem→3D** (Tripo, Meshy, Hunyuan3D, TRELLIS, Hitem3D).
2. **Malha quebrada.** Peças sobrepostas sem união, furos, faces invertidas e "poeira" flutuante fazem o fatiador errar ou imprimir buraco.
3. **Detalhe menor que o bico.** Com bico 0.4 mm, qualquer parte com menos de ~0.8 mm de espessura (dedos, mechas, espada, óculos) some ou quebra.
4. **Sem pé plano e sem suporte certo.** Boneco tomba, descola ou sai com "barba" embaixo do queixo e dos braços.

Este fluxo ataca as quatro causas.

## Fluxo

### 0. Briefing rápido (pergunte só o que faltar)
- Impressora e tipo: FDM (bico 0.4? 0.2?) ou resina. Se não souber, assuma FDM bico 0.4, PLA.
- Altura final (padrão 80 mm; abaixo de 50 mm no FDM o rosto perde definição).
- Uma cor ou multicor (AMS/MMU)? Vai pintar depois?
- Base com nome? Pose?

### 1. Imagem de referência que "imprime bem"
A qualidade do 3D depende 80% da imagem. Gere (skill image-gen ou ferramenta que o usuário usa) ou ajuste a foto dele para cumprir:
- corpo inteiro, de frente, câmera na altura do peito, fundo branco liso, luz uniforme sem sombra dura;
- pose fechada: braços colados ao corpo ou nas costas/cintura, pernas juntas ou levemente abertas, nada esticado para longe;
- estilo **chibi / vinil colecionável** (cabeça grande, membros grossos) — é o que mais perdoa no FDM;
- acessórios grossos e encostados no corpo; nada fino solto no ar (fio de cabelo, alça, cajado fino).

Modelo de prompt (adapte):
`full body 3D collectible vinyl figure of [pessoa/personagem], chibi proportions, standing, arms close to the body, thick limbs, chunky simple hair, front view, plain white background, soft even studio lighting, matte clay material, no thin parts`

Se tiver foto da pessoa, peça também uma vista de costas/lado na mesma ferramenta (multi-view melhora muito o verso).

### 2. Imagem → 3D
Em ordem de preferência (verifique preços/versões atuais na hora, mudam rápido):
- **Tripo** (tripo3d.ai) — melhor fidelidade e malha mais limpa para impressão; tem multi-view.
- **Meshy** (meshy.ai) — tem modo figurine e STL Repair; bom para multicolor.
- **Hitem3D** — altíssima resolução, bom para resina.
- **Hunyuan3D / TRELLIS** — gratuitos/open source (há demos no Hugging Face); pedem reparo.
Exporte **GLB ou OBJ** (ou STL) sem otimizar polígonos ("high/ultra"). Peça o arquivo ao usuário se ele mesmo gerou.

### 3. Preparar para impressão (rode o script)
```bash
pip install --break-system-packages -q trimesh manifold3d libigl scikit-image fast_simplification scipy matplotlib networkx rtree
python3 -I scripts/preparar_boneco.py ENTRADA.glb --altura 80 --base 45 --saida saida/
```
Opções: `--bico 0.2`, `--camada 0.08`, `--voxel 0.2` (força reconstrução mais fina), `--voxel nao`, `--sem-corte-pe`, `--oco 2` (resina: casca de 2 mm).

O script: gira Y→Z, conserta, une peças sobrepostas por booleana exata; se ainda estiver furado, reconstrói um volume fechado (winding number) sem perder a forma; põe na altura; corta 0.8 mm do pé (sola plana); funde base redonda; mede partes finas e saliências; salva `boneco.stl`, `boneco.3mf`, `previa.png` e `relatorio.json`.

**Sempre olhe a `previa.png` (Read) antes de entregar.** Pontos vermelhos = finos demais. Leia os `alertas`:
- partes finas → aumente `--altura`, peça imagem com membros mais grossos, ou recomende bico 0.2 / resina;
- peças soltas → objeto flutuante (olho, acessório): una ao corpo ou imprima separado e cole;
- muitas saliências → oriente e use suporte em árvore (passo 5).
Itere até `alertas` vazio ou com riscos aceitos pelo usuário.

### 4. Base com nome (opcional)
Use `references/base_nome.scad` no OpenSCAD (`apt-get install -y openscad` ou o usuário abre no app): gera base com texto em relevo; depois una ao boneco (`manifold3d` ou no próprio fatiador, "montar"). Texto mínimo: 5 mm de altura de letra, 0.8 mm de relevo.

### 5. Configuração de fatiamento para bonecos (entregue junto)
Veja `references/fatiamento.md`. Resumo FDM bico 0.4, PLA:
- camada 0.12 (0.08 para rosto até 60 mm); "altura de camada adaptativa" ligada se houver;
- 3 paredes, 10–15% preenchimento giroide, topo/fundo 4;
- **suporte em árvore (tree/organic)**, ângulo 50°, distância Z 0.2, interface ligada; só "tocando a mesa" se possível;
- brim 4–6 mm se não tiver base; velocidade de parede externa 40–60 mm/s; ironing desligado;
- orientação: em pé; se o queixo/braços derem muita saliência, inclinar 10–20° para trás.
- Bonecos grandes ou com pose aberta: dividir em partes (cabeça/corpo/braços) com pino de 4 mm e folga 0.2 mm.

### 6. Entrega
Envie STL + 3MF + prévia + resumo dos alertas e das configurações. Diga o tempo/filamento só se o usuário fatiar (não estime de cabeça).

## Quando usar código (OpenSCAD/CadQuery) em vez de IA
Peças geométricas: base, placa de nome, suporte de celular com boneco, encaixes, chaveiro com argola. Para o boneco em si, não.

## Ferramentas extras (se o usuário rodar Claude Code/Desktop no PC)
- Blender + MCP (`uvx mcp-for-blender`) com o add-on 3D Print Toolbox: retoques manuais e esculpir.
- `mcp-printable` (overhang, paredes finas, folgas) e `kiln3d` (checagem + envio para Bambu/Prusa/Klipper).
- OrcaSlicer/Bambu Studio/PrusaSlicer para fatiar.
