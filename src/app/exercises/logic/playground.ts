import {
  analizarInventario,
  contarProductosPorCategoria,
  eliminarMenores,
  eliminarUsuario,
  Habitacion,
  obtenerNombresDeUsuariosActivos,
  obtenerRankingVendedores,
  obtenerResumenPedidos,
  Pedido,
  ProductoNuevo,
  ProductoTienda,
  Reserva,
  Venta,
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

const ventas: Venta[] = [
  {
    vendedor: 'Carlos',
    producto: 'Laptop',
    cantidad: 2,
    precio: 1000,
    estado: 'completada',
  },
  {
    vendedor: 'Ana',
    producto: 'Mouse',
    cantidad: 5,
    precio: 20,
    estado: 'completada',
  },
  {
    vendedor: 'Carlos',
    producto: 'Teclado',
    cantidad: 3,
    precio: 50,
    estado: 'completada',
  },
  {
    vendedor: 'Pedro',
    producto: 'Monitor',
    cantidad: 2,
    precio: 300,
    estado: 'cancelada',
  },
  {
    vendedor: 'Ana',
    producto: 'Laptop',
    cantidad: 1,
    precio: 1000,
    estado: 'completada',
  },
  {
    vendedor: 'Pedro',
    producto: 'Mouse',
    cantidad: 10,
    precio: 20,
    estado: 'completada',
  },
  {
    vendedor: 'Laura',
    producto: 'Monitor',
    cantidad: 3,
    precio: 300,
    estado: 'completada',
  },
  {
    vendedor: 'Carlos',
    producto: 'Mouse',
    cantidad: 4,
    precio: 20,
    estado: 'cancelada',
  },
  {
    vendedor: 'Laura',
    producto: 'Laptop',
    cantidad: 1,
    precio: 1000,
    estado: 'completada',
  },
  {
    vendedor: 'Ana',
    producto: 'Teclado',
    cantidad: 2,
    precio: 50,
    estado: 'completada',
  },
];

const productosTienda: ProductoTienda[] = [
  {
    id: 1,
    nombre: 'Laptop',
    categoria: 'Tecnología',
    precio: 1200,
    stock: 5,
    ventas: 18,
    activo: true,
  },
  {
    id: 2,
    nombre: 'Mouse',
    categoria: 'Tecnología',
    precio: 25,
    stock: 30,
    ventas: 45,
    activo: true,
  },
  {
    id: 3,
    nombre: 'Silla',
    categoria: 'Muebles',
    precio: 150,
    stock: 0,
    ventas: 12,
    activo: true,
  },
  {
    id: 4,
    nombre: 'Mesa',
    categoria: 'Muebles',
    precio: 300,
    stock: 8,
    ventas: 6,
    activo: false,
  },
  {
    id: 5,
    nombre: 'Teclado',
    categoria: 'Tecnología',
    precio: 75,
    stock: 3,
    ventas: 32,
    activo: true,
  },
  {
    id: 6,
    nombre: 'Monitor',
    categoria: 'Tecnología',
    precio: 400,
    stock: 10,
    ventas: 22,
    activo: true,
  },
  {
    id: 7,
    nombre: 'Estantería',
    categoria: 'Muebles',
    precio: 180,
    stock: 4,
    ventas: 9,
    activo: true,
  },
  {
    id: 8,
    nombre: 'Auriculares',
    categoria: 'Tecnología',
    precio: 90,
    stock: 0,
    ventas: 28,
    activo: false,
  },
  {
    id: 9,
    nombre: 'Escritorio',
    categoria: 'Muebles',
    precio: 250,
    stock: 6,
    ventas: 15,
    activo: true,
  },
];

const productosNuevos: ProductoNuevo[] = [
  {
    id: 1,
    nombre: 'Laptop',
    precio: 1200,
    categoria: 'Tecnología',
    activo: true,
  },
  { id: 2, nombre: 'Mouse', precio: 25, categoria: 'Tecnología', activo: true },
  { id: 3, nombre: 'Silla', precio: 150, categoria: 'Muebles', activo: true },
  {
    id: 4,
    nombre: 'Monitor',
    precio: 400,
    categoria: 'Tecnología',
    activo: false,
  },
  {
    id: 5,
    nombre: 'Teclado',
    precio: 75,
    categoria: 'Tecnología',
    activo: true,
  },
];

const pedidos: Pedido[] = [
  {
    id: 1,
    cliente: 'Carlos',
    productos: [
      { productoId: 1, cantidad: 1 },
      { productoId: 2, cantidad: 2 },
    ],
    estado: 'completado',
  },
  {
    id: 2,
    cliente: 'Ana',
    productos: [{ productoId: 3, cantidad: 2 }],
    estado: 'completado',
  },
  {
    id: 3,
    cliente: 'Pedro',
    productos: [
      { productoId: 4, cantidad: 1 },
      { productoId: 5, cantidad: 3 },
    ],
    estado: 'completado',
  },
  {
    id: 4,
    cliente: 'Laura',
    productos: [
      { productoId: 1, cantidad: 1 },
      { productoId: 5, cantidad: 2 },
    ],
    estado: 'pendiente',
  },
  {
    id: 5,
    cliente: 'Carlos',
    productos: [
      { productoId: 2, cantidad: 5 },
      { productoId: 3, cantidad: 1 },
    ],
    estado: 'completado',
  },
  {
    id: 6,
    cliente: 'Ana',
    productos: [{ productoId: 1, cantidad: 2 }],
    estado: 'cancelado',
  },
];

const habitaciones: Habitacion[] = [
  { id: 1, tipo: 'Estándar', precioPorNoche: 80, capacidad: 2, activa: true },
  { id: 2, tipo: 'Suite', precioPorNoche: 180, capacidad: 4, activa: true },
  { id: 3, tipo: 'Familiar', precioPorNoche: 140, capacidad: 5, activa: true },
  { id: 4, tipo: 'Económica', precioPorNoche: 60, capacidad: 2, activa: false },
  { id: 5, tipo: 'Deluxe', precioPorNoche: 250, capacidad: 3, activa: true },
];

const reservas: Reserva[] = [
  {
    id: 1,
    cliente: 'Carlos',
    habitacionId: 2,
    noches: 3,
    huespedes: 2,
    estado: 'confirmada',
  },
  {
    id: 2,
    cliente: 'Ana',
    habitacionId: 1,
    noches: 2,
    huespedes: 2,
    estado: 'confirmada',
  },
  {
    id: 3,
    cliente: 'Pedro',
    habitacionId: 4,
    noches: 5,
    huespedes: 1,
    estado: 'confirmada',
  },
  {
    id: 4,
    cliente: 'Laura',
    habitacionId: 5,
    noches: 2,
    huespedes: 2,
    estado: 'pendiente',
  },
  {
    id: 5,
    cliente: 'Carlos',
    habitacionId: 3,
    noches: 4,
    huespedes: 5,
    estado: 'confirmada',
  },
  {
    id: 6,
    cliente: 'Ana',
    habitacionId: 5,
    noches: 1,
    huespedes: 4,
    estado: 'confirmada',
  },
  {
    id: 7,
    cliente: 'Sofia',
    habitacionId: 1,
    noches: 6,
    huespedes: 1,
    estado: 'confirmada',
  },
];
//-------------------------------------------------------------------------------------------------------------------------------------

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

console.log(
  'Resultado quinta función colecciones',
  obtenerRankingVendedores(ventas),
);

console.log(
  'Resultado sexta función colecciones',
  analizarInventario(productosTienda, 'tecnología'),
);

console.log(
  'Resultado séptima función',
  obtenerResumenPedidos(pedidos, productosNuevos),
);

console.log(
  'Resultado octava función',
  obtenerResumenPedidos(pedidos, productosNuevos),
);
