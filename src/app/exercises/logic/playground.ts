import {
  contarProductosPorCategoria,
  eliminarMenores,
  eliminarUsuario,
  obtenerNombresDeUsuariosActivos,
} from './colecciones/colecciones';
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

const usuarios = [
  { id: 1, nombre: 'Carlos', edad: 25, activo: true },
  { id: 2, nombre: 'Ana', edad: 17, activo: true },
  { id: 3, nombre: 'Pedro', edad: 32, activo: false },
  { id: 4, nombre: 'Laura', edad: 28, activo: true },
  { id: 5, nombre: 'Miguel', edad: 16, activo: false },
];

const productos = [
  { nombre: 'Laptop', categoria: 'Tecnología', precio: 1200 },
  { nombre: 'Mouse', categoria: 'Tecnología', precio: 25 },
  { nombre: 'Silla', categoria: 'Muebles', precio: 150 },
  { nombre: 'Mesa', categoria: 'Muebles', precio: 300 },
  { nombre: 'Teclado', categoria: 'Tecnología', precio: 75 },
];

const numeros = [12, 5, 8, 20, 3, 15, 7, 30];

const usuariosNuevos = [
  { id: 1, nombre: 'Carlos', activo: true },
  { id: 2, nombre: 'Ana', activo: false },
  { id: 3, nombre: 'Pedro', activo: true },
  { id: 4, nombre: 'Laura', activo: false },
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

//---------------------------------------------------------------------------------------------------------------------------------

console.log(
  'Resultado primera función colecciones: ',
  obtenerNombresDeUsuariosActivos(usuarios),
);

console.log(
  'Resultado segunda función colecciones: ',
  contarProductosPorCategoria(productos),
);

console.log('Resultado tercera función colecciones', eliminarMenores(numeros));

console.log(
  'Resultado cuarta función colecciones',
  eliminarUsuario(usuariosNuevos, 2),
);
