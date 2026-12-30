/* Puxa o último fatiamento direto do fatiador do computador, sem exportar arquivo nem tirar print. Só lê.
   Precisa do 3d Gran instalado pelo aplicativo do Claude para computador: lá `claude.use("desktop")` dá acesso aos arquivos, depois que a pessoa permite.
   Ao fatiar, o Anycubic Slicer Next grava cada mesa em <temporários>/anycubicslicer_model/<dia>/<hora#processo#id>/Metadata/.<processo>.<n>.gcode
   e, ao lado, um .gcode.metadata de uns 40 KB com o peso, o tempo, o nome e a foto. O OrcaSlicer e o Bambu Studio usam a mesma árvore, só com o .gcode.
   O fatiador apaga a pasta quando fecha. Script clássico, carregado depois de leitor.js: completa window.Fatiador3D. */
(function (g) {
  "use strict";

  const { lerGcode, fotoGcode, textoGcode } = g.Leitor3D;
  const PROGRAMAS = [[/^anycubic\w*_model$/i, "Anycubic Slicer Next"], [/^orca\w*_model$/i, "OrcaSlicer"], [/^bamb\w*_model$/i, "Bambu Studio"]];
  const ultima = p => p.slice(Math.max(p.lastIndexOf("/"), p.lastIndexOf("\\")) + 1);
  const cada = async (l, f) => (await Promise.all(l.map(f))).flat();

  // "Estante_de_arcos.stl_1_id_0_copy_0" → "Estante de arcos"
  const semSobras = n => n.replace(/_id_\d+_copy_\d+$/i, "").replace(/\.(stl|step|stp|3mf|obj|amf)(_\d+)?$/i, "").replace(/[_+\s]+/g, " ").trim();
  // o nome do projeto ou, se ele não foi salvo, o das peças que estão na mesa
  function nomeDe(textos) {
    const projeto = semSobras((textos[0].match(/^; *project_name *= *(.+)$/m) || [])[1] || "");
    if (projeto && !/^(untitled|sem t[ií]tulo)$/i.test(projeto)) return projeto;
    const pecas = [...new Set(textos.flatMap(t => {
      const l = [...((t.match(/^; *source_info:.*$/m) || [""])[0]).matchAll(/"name":("(?:[^"\\]|\\.)*")/g)].map(m => JSON.parse(m[1]));
      return l.length ? l : [...t.matchAll(/^(?:; printing object (.+?) id:\d+|EXCLUDE_OBJECT_DEFINE NAME=(\S+))/gm)].map(m => m[1] || m[2]);
    }).map(semSobras).filter(Boolean))];
    return pecas.length > 3 ? `${pecas[0]} e mais ${pecas.length - 1}` : pecas.join(" + ");
  }

  // `d`: o que `claude.use("desktop")` devolve. → { nome, quando, programa, foto, mesas } do projeto fatiado por último, ou null se não há nenhum.
  async function ultimo(d) {
    let falha = null;
    const lista = p => d.fs.readdir(p).catch(e => { if (!/^E(NOENT|NOTDIR|PERM|ACCES)/.test(e.message)) falha = e; return []; });
    const pastas = async p => (await lista(p)).filter(x => x.isDirectory).map(x => p + (p.includes("\\") ? "\\" : "/") + x.name);
    const raizes = async base => (await pastas(base)).filter(p => PROGRAMAS.some(([re]) => re.test(ultima(p))));
    let achadas = await raizes((await d.os.tmpdir()).replace(/[\\/]+$/, "")); // é este pedido que abre a janela de permissão
    if (!achadas.length && (await d.os.platform()) === "win32") achadas = await raizes("~/AppData/Local/Temp");
    const fatias = await cada(await cada(await cada(achadas, pastas), pastas), async projeto => {
      const b = projeto.includes("\\") ? "\\" : "/", pasta = projeto + b + "Metadata", nomes = (await lista(pasta)).filter(x => x.isFile).map(x => x.name);
      return cada(nomes.filter(n => /\.gcode$/i.test(n)), async n => {
        const arq = pasta + b + n, e = await d.fs.stat(arq).catch(() => null);
        return e && e.size ? [{ projeto, arq, quando: e.mtimeMs, ordem: +(n.match(/(\d+)\.gcode$/i) || [])[1] || 0, resumo: nomes.includes(n + ".metadata") }] : [];
      });
    });
    if (!fatias.length) { if (falha) throw falha; return null; }
    const nova = fatias.reduce((a, b) => (b.quando > a.quando ? b : a)), textos = [];
    const mesas = await cada(fatias.filter(f => f.projeto === nova.projeto).sort((a, b) => a.ordem - b.ordem), async f => {
      let t = f.resumo ? await d.fs.readFile(f.arq + ".metadata", "utf8").catch(() => "") : "", r = lerGcode(t);
      if (!r) r = lerGcode((t = await textoGcode(new Blob([await d.fs.readFile(f.arq)]))));
      return r ? [{ ...r.mesas[0], indice: f.ordem, foto: fotoGcode(t), texto: t }] : [];
    });
    if (!mesas.length) return null;
    for (const m of mesas) { textos.push(m.texto); delete m.texto; }
    return { nome: nomeDe(textos).slice(0, 90), quando: new Date(nova.quando), programa: PROGRAMAS.find(([re]) => nova.projeto.split(/[\\/]/).some(x => re.test(x)))[1], foto: mesas[0].foto, mesas };
  }

  g.Fatiador3D = { ultimo };
})(globalThis);
