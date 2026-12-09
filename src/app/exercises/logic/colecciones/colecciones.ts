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

export function obtenerNombresDeUsuariosActivos(usuarios: Usuario[]) {
  let usuariosActivos = usuarios.filter(
    (usuario) => usuario.edad >= 18 && usuario.activo === true,
  );

  return usuariosActivos.map((usuario) => usuario.nombre);
}

export function obtenerNombresDeUsuariosActivosWithReduce(usuarios: Usuario[]) {
  return usuarios.reduce((nombres, usuario) => {
    if (usuario.activo === true && usuario.edad >= 18) {
      nombres.push(usuario.nombre);
      return nombres;
    }
    return nombres;
  }, [] as string[]);
}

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

export function eliminarMenores(numeros: number[]) {
  return numeros.filter((numero) => numero > 10).slice(0, 3);
}

export function eliminarUsuario(usuarios: Usuarios[], id: number) {
  const eliminarUsuario = usuarios.findIndex((usuario) => usuario.id === id);
  return eliminarUsuario === -1
    ? undefined
    : usuarios.splice(eliminarUsuario, 1).pop();
}
