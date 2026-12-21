# Visão geral nova (módulo)

A tela de Visão geral do Casa & Cartórios refeita como um módulo independente: mais visual, com animação de entrada e explicações curtas em cada cartão.

## O que tem

| Arquivo | Para que serve |
|---|---|
| `visao-geral.js` | O módulo: desenha a Visão geral inteira dentro de um elemento. Traz o próprio CSS (classes `vg-`). |
| `adaptador.js` | Liga o módulo ao painel atual (`financas/index.html`): monta os dados e conecta os botões às ações do painel. |
| `exemplo.html` | Prévia com dados fictícios. Abra no navegador junto com `visao-geral.js`. |

## Cartões

1. **Hoje**: dia da semana grande, saudação, uma frase com o que pede atenção (atrasadas, vencendo na semana, itens "a conferir") e um anel com quanto do mês já passou.
2. **Pulso do mês**: Entrou, Saiu e Sobrou (entrou − saiu), cada um comparado com o mês passado.
3. **Ritmo de gastos**: barra do que saiu até hoje, com um traço marcando onde o mês passado estava no mesmo dia.
4. **Lançar**: Gasto, Recebido, Conta fixa e Investimento.
5. **Para onde foi o dinheiro**: rosca por categoria, com filtro Tudo / Casa / cada cartório. Tocar numa fatia destaca o valor no centro.
6. **Entrou e saiu, mês a mês**: barras dos últimos 6 meses, com a linha do que sobrou, e o mesmo filtro.
7. **Contas a pagar**: faixa com os próximos 14 dias, bolinhas na cor do painel e lista com o círculo para marcar como pago.
8. **Calendário de gastos**: mapa do mês. Quanto mais claro o dia, mais saiu. Tocar abre os lançamentos do dia.
9. **Cartórios**: resultado do mês, barras de receita e despesa e a linha dos últimos 6 meses de cada cartório.
10. **O que olhar agora**: leituras automáticas. Exemplos:
    - renda da Casa não lançada (explica por que a sobra aparece negativa);
    - cartório sem receita no mês;
    - maior gasto do mês;
    - ritmo comparado com o mês passado;
    - parcelas longas (quantas faltam e quanto);
    - itens "a conferir".
11. **Investimentos**: patrimônio e variação no mês (só aparece se houver investimentos).

**Animação:** os cartões sobem em sequência, os números contam até o valor, e a rosca, o anel e as barras se desenham. Quem pediu ao sistema menos movimento vê tudo parado.

**Tema e tela:** funciona nos temas claro e escuro e de 360 px (celular) até telas largas.

## Formato dos dados

```js
VisaoGeral.render(elemento, {
  hoje: 'AAAA-MM-DD',
  nome: 'Nome de quem usa',
  paineis: [ { id: 'casa', nome: 'Casa', curto: 'Casa', cor: '#2F6BFF', tipo: 'casa' },
             { id: 'c1', nome: 'Cartório 1', curto: 'Cartório', cor: '#14A05A', tipo: 'cartorio' } ],
  lancamentos: [ { id, painel, tipo: 'rec' | 'desp', data: 'AAAA-MM-DD', valor, desc, cat, tags: [], interno: false } ],
  contas: [ { id, painel, desc, cat, valor, venc: 'AAAA-MM-DD', pago: false } ],
  investimentos: { total, variacaoMes } | null,
  acoes: { pagar(id), novo(tipo, painel), irPara(onde, detalhe) }
});
```

Detalhes do formato:
- **`lancamentos`:** só o que já foi pago ou recebido, de pelo menos os últimos 7 meses.
- **`interno: true`:** marca a retirada do titular e a "Retirada do cartório" da Casa. Elas ficam fora do "Tudo" para o mesmo dinheiro não contar duas vezes, e não contam como despesa do cartório.
- **`contas`:** as contas em aberto, atrasadas ou futuras.
- **`novo(tipo)`:** recebe `'desp'`, `'rec'`, `'fixa'` ou `'invest'`.
- **`irPara(onde)`:** recebe `'lancamentos'` (com a etiqueta), `'dia'`, `'painel'`, `'investimentos'` ou `'contas'`.

## Prompt para a IA aplicar no painel

> Quero trocar a tela "Visão geral" do meu painel Casa & Cartórios (`financas/index.html`, um arquivo HTML único) pela versão nova que está nesta pasta. Leia o LEIA-ME.md, o `visao-geral.js` e o `adaptador.js` antes de mexer.
>
> 1. Cole o conteúdo inteiro de `visao-geral.js` num `<script>` novo, logo antes do `<script>` principal do painel. Não use `src`: o painel precisa continuar sendo um arquivo só.
> 2. Cole o conteúdo de `adaptador.js` dentro do script principal, logo antes da chamada final `iniciar();`. Ele já traz a nova `vGeral()`, que substitui a antiga; apague a `vGeral()` antiga e as funções que só ela usava (cardOla, cardAcoes, cardPagar, cardSemana, cardCalendario, cardGastos, cardCart, cardInvest) se nenhuma outra tela as usar.
> 3. Em `render()`, troque `if(corpo===ULT)return;` por `if(corpo===ULT){montaVG();return}` e acrescente `montaVG();` como última linha da função.
> 4. Se o painel também roda na versão hospedada (`financas/online/`), rode `python3 financas/online/montar.py` de novo.
> 5. Teste: abra a Visão geral no computador e no celular, nos temas claro e escuro. Marque uma conta como paga pelo círculo e confira que ela some da lista. Troque o filtro da rosca e das barras para cada cartório. Vá para outra aba, volte e confira que a tela reaparece. Tudo isso sem erros no console e sem rolagem lateral.
>
> Não mude o visual dos cartões nem os textos do módulo. Se algum dado não bater com o formato do LEIA-ME, ajuste o adaptador, não o módulo.
