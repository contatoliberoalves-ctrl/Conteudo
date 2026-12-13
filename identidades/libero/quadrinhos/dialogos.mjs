// Diálogos dos carrosséis em quadrinho (usados por quadrinho.mjs e tirinhas.mjs).
// expr: triste | raiva | confuso | curioso | confiante. lado: onde fica o boneco.
export const CARROSSEIS = [
  {
    id: 'o-que-voce-ja-venceu',
    slides: [
      { quadros: [
        { expr: 'triste', fala: 'Eu ainda não passei na OAB…', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você conseguiu concluir a faculdade de Direito?', lado: 'direita' } ] },
      { quadros: [
        { expr: 'raiva', fala: 'Que raiva. Estou na repescagem!', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você passou na 1ª fase?', lado: 'direita' } ] },
      { quadros: [
        { expr: 'confuso', fala: 'Eu não sei qual material comprar pra estudar?', lado: 'esquerda' },
        { expr: 'curioso', fala: 'E você hoje pode escolher?', lado: 'direita' } ] },
      { conclusao: 'Não deixe que o que te falta te impeça de ver **o quanto você já venceu!**' },
    ],
  },
];

