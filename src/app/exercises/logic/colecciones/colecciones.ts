import { reduce } from 'rxjs';

interface Usuario {
  id: number;
  nombre: string;
  edad: number;
  activo: boolean;
}
interface Producto {
  nombre: string;
  categoria: string;
  precio: number;
}

interface ConteoCategorias {
  [categoria: string]: number;
}

interface Usuarios {
  id: number;
  nombre: string;
  activo: boolean;
}

export interface Venta {
  vendedor: string;
  producto: string;
  cantidad: number;
  precio: number;
  estado: 'completada' | 'cancelada';
}

interface ResumenVendedor {
  vendedor: string;
  totalVendido: number;
}

export interface ProductoTienda {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  ventas: number;
  activo: boolean;
}

export interface ProductoNuevo {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  activo: boolean;
}

export interface Pedido {
  id: number;
  cliente: string;
  productos: {
    productoId: number;
    cantidad: number;
  }[];
  estado: 'completado' | 'pendiente' | 'cancelado';
}
interface ResumenPedido {
  pedidoId: number;
  cliente: string;
  total: number;
}
export interface Habitacion {
  id: number;
  tipo: string;
  precioPorNoche: number;
  capacidad: number;
  activa: boolean;
}
export interface Reserva {
  id: number;
  cliente: string;
  habitacionId: number;
  noches: number;
  huespedes: number;
  estado: 'confirmada' | 'pendiente' | 'cancelada';
}

interface ResumenReserva {
  reservaId: number;
  cliente: string;
  total: number;
}

//---------------------------------------------------------------------------------------------------------------------------------

export function obtenerNombresDeUsuariosActivos(usuarios: Usuario[]) {
  let usuariosActivos = usuarios.filter(
    (usuario) => usuario.edad >= 18 && usuario.activo === true,
  );

  return usuariosActivos.map((usuario) => usuario.nombre);
}

//-------------------------------------------------------------------------------------------------------------------------------

export function obtenerNombresDeUsuariosActivosWithReduce(usuarios: Usuario[]) {
  return usuarios.reduce((nombres, usuario) => {
    if (usuario.activo === true && usuario.edad >= 18) {
      nombres.push(usuario.nombre);
      return nombres;
    }
    return nombres;
  }, [] as string[]);
}
//-------------------------------------------------------------------------------------------------------------------------------

export function contarProductosPorCategoria(
  productos: Producto[],
): ConteoCategorias {
  return productos.reduce<ConteoCategorias>((acumulador, producto) => {
    if (acumulador[producto.categoria] === undefined) {
      acumulador[producto.categoria] = 1;
    } else {
      acumulador[producto.categoria]++;
    }
    return acumulador;
  }, {});
}
//-------------------------------------------------------------------------------------------------------------------------------

export function eliminarMenores(numeros: number[]) {
  return numeros.filter((numero) => numero > 10).slice(0, 3);
}
//------------------------------------------------------------------------------------------------------------------------------

export function eliminarUsuario(usuarios: Usuarios[], id: number) {
  const eliminarUsuario = usuarios.findIndex((usuario) => usuario.id === id);
  return eliminarUsuario === -1
    ? undefined
    : usuarios.splice(eliminarUsuario, 1).pop();
}
//-------------------------------------------------------------------------------------------------------------------------------

export function obtenerRankingVendedores(ventas: Venta[]): ResumenVendedor[] {
  let totales = ventas
    .filter((vendedor) => vendedor.estado !== 'cancelada')
    .reduce(
      (acumulador, valor) => {
        if (!acumulador[valor.vendedor]) {
          acumulador[valor.vendedor] = valor.precio * valor.cantidad;
        } else {
          acumulador[valor.vendedor] += valor.precio * valor.cantidad;
        }
        return acumulador;
      },
      {} as Record<string, number>,
    );

  let resumenVendedores: ResumenVendedor[] = Object.entries(totales)
    .map(([vendedor, totalVendido]) => ({
      vendedor,
      totalVendido,
    }))
    .sort((a, b) => b.totalVendido - a.totalVendido);

  return resumenVendedores.length < 3
    ? resumenVendedores
    : resumenVendedores.slice(0, 3);
}
//-------------------------------------------------------------------------------------------------------------------------------
export function analizarInventario(
  productos: ProductoTienda[],
  categoria: string,
): Producto[] {
  let resumenProductos = productos
    .filter(
      (producto) =>
        producto.activo &&
        producto.stock > 0 &&
        producto.categoria.toUpperCase() === categoria.toUpperCase() &&
        producto.precio * producto.ventas > 2000,
    )
    .sort((a, b) => b.precio * b.ventas - a.precio * a.ventas);

  return resumenProductos.length < 3
    ? resumenProductos
    : resumenProductos.slice(0, 3);
}
//-------------------------------------------------------------------------------------------------------------------------------

export function obtenerResumenPedidos(
  pedidos: Pedido[],
  productos: ProductoNuevo[],
): ResumenPedido[] {
  let pedidosCompletos = pedidos.filter(
    (pedido) => pedido.estado === 'completado',
  );
  let resumenProductos: ResumenPedido[] = pedidosCompletos
    .map((pedido) => ({
      pedidoId: pedido.id,
      cliente: pedido.cliente,
      total: calcularPrecioTotal(pedido.productos, productos),
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  return resumenProductos.filter((producto) => producto.total !== -1);
}

function calcularPrecioTotal(
  productosPedidos: { productoId: number; cantidad: number }[],
  productos: ProductoNuevo[],
): number {
  let precioTotal = -1;
  productosPedidos.forEach((productoPedido) => {
    let productoEncontrado = productos.find(
      (producto) =>
        productoPedido.productoId === producto.id && producto.activo,
    );
    if (productoEncontrado) {
      precioTotal += productoEncontrado.precio * productoPedido.cantidad;
    }
  });
  return precioTotal;
}
//-------------------------------------------------------------------------------------------------------------------------------
export function obtenerResumenReservas(
  reservas: Reserva[],
  habitaciones: Habitacion[],
): ResumenReserva[] {
  let reservasConfirmadas = reservas.filter(
    (reserva) => reserva.estado === 'confirmada',
  );
  let resumenReservas = reservasConfirmadas.map(
    (reserva) =>
      ({
        reservaId: reserva.id,
        cliente: reserva.cliente,
        total: calcularImporteTotalReserva(
          {
            idHabitacion: reserva.id,
            estadoHabitacion: reserva.estado,
            cantHuespedes: reserva.huespedes,
            cantNoches: reserva.noches,
          },
          habitaciones,
        ),
      }) as ResumenReserva,
  );
  return resumenReservas;
}

function calcularImporteTotalReserva(
  datosReserva: {
    idHabitacion: number;
    estadoHabitacion: string;
    cantHuespedes: number;
    cantNoches: number;
  },
  habitaciones: Habitacion[],
): number {
  let importeTotal = 0;

  return 0;
}
