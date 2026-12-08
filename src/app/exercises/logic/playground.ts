import {
  contarOcurrencias,
  encontrarMayorEnMatriz,
  encontrarMayorYPosicion,
  encontrarMenorEnFilas,
  sumarColumnas,
  sumarDiagonalPrincipal,
  sumarDiagonalSecundaria,
  sumarElementos,
  sumarElementosWithReduce,
  sumarFilas,
} from './matrices/matrices';

console.log('¡El laboratorio está funcionando!');
const matrizPrueba = [
  [12, 5, 8],
  [3, 25, 7],
  [14, 9, 2],
];

const matrizPrueba2 = [
  [2, 5, 7, 2],
  [3, 2, 8, 5],
  [2, 9, 1, 2],
];

console.log('Resultado primera función: ', sumarElementos(matrizPrueba));

console.log(
  'Resultado segunda función',
  sumarElementosWithReduce(matrizPrueba),
);
console.log('Resultado tercera función', encontrarMayorEnMatriz(matrizPrueba));

console.log('Resultado cuarta función', contarOcurrencias(matrizPrueba2, 2));

console.log('Resultado quinta función', sumarFilas(matrizPrueba));

console.log('Resultado sexta función', sumarColumnas(matrizPrueba));

console.log('Resultado séptima función', encontrarMayorYPosicion(matrizPrueba));

console.log('Resultado octava función', sumarDiagonalPrincipal(matrizPrueba));

console.log('Resultado novena función', sumarDiagonalSecundaria(matrizPrueba));

console.log('Resultado décima función', encontrarMenorEnFilas(matrizPrueba));
