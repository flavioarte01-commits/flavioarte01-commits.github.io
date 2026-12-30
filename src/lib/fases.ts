/** As cinco fases do curso. A cor de cada tela diz em que fase você está. */
export const fases = [
  { numero: 1, nome: 'Entender o problema', modulos: [1, 2, 3] },
  { numero: 2, nome: 'Planejar a solução', modulos: [4, 5, 6] },
  { numero: 3, nome: 'Prototipar e testar', modulos: [7, 8] },
  { numero: 4, nome: 'Dar forma', modulos: [9, 10, 11, 12] },
  { numero: 5, nome: 'Negócio e carreira', modulos: [13, 14, 15, 16] },
];
export const faseDe = (modulo: number) => fases.find((f) => f.modulos.includes(modulo))!;
