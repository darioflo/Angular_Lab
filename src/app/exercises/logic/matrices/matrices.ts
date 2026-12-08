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

export function sumarElementos(matriz: number[][]): number {
  let acumulador = 0;
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      acumulador += matriz[i][j];
    }
  }
  return acumulador;
}

//sumarElementos(matrizPrueba)

export function sumarElementosWithReduce(matriz: number[][]): number {
  const resultado: number = matriz.reduce(
    (resultadoFinal, fila) =>
      resultadoFinal +
      fila.reduce((acumulador, numero) => (acumulador += numero), 0),
    0,
  );
  return resultado;
}

//sumarElementosWithReduce(matrizPrueba);

export function encontrarMayorEnMatriz(matriz: number[][]): number {
  let mayor = 0;
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] > mayor) {
        mayor = matriz[i][j];
      }
    }
  }
  return mayor;
}

//encontrarmayorEnMatriz(matrizPrueba)

export function contarOcurrencias(matriz: number[][], numero: number): number {
  let cantApariciones: number = 0;
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] === numero) {
        cantApariciones++;
      }
    }
  }
  return cantApariciones;
}

//contarOcurrencias(matrizPrueba2,2)

export function sumarFilas(matriz: number[][]): Array<number> {
  let sumaFilas = matriz.map((fila) =>
    fila.reduce((acumulador, valor) => (acumulador += valor), 0),
  );
  return sumaFilas;
}

//sumarFilas(matrizPrueba)

export function sumarColumnas(matriz: number[][]): Array<number> {
  let sumaColumnas = [];
  for (let i = 0; i < matriz[0].length; i++) {
    let acumulado: number = 0;
    for (let j = 0; j < matriz.length; j++) {
      acumulado += matriz[j][i];
    }
    sumaColumnas.push(acumulado);
  }
  return sumaColumnas;
}

//sumarColumnas(matrizPrueba)

export function encontrarMayorYPosicion(matriz: number[][]) {
  let mayor = matriz[0][0];
  let fila = 0;
  let columna = 0;
  for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] > mayor) {
        mayor = matriz[i][j];
        fila = i;
        columna = j;
      }
    }
  }
  return {
    numeroMayor: mayor,
    fila: fila,
    columna: columna,
  };
}

export function sumarDiagonalPrincipal(matriz: number[][]): number {
  let sumaDiagonal = 0;
  for (let i = 0; i < matriz.length; i++) {
    sumaDiagonal += matriz[i][i];
  }

  return sumaDiagonal;
}

export function sumarDiagonalSecundaria(matriz: number[][]): number {
  let sumaDiagonal = 0;
  for (let i = 0; i < matriz.length; i++) {
    sumaDiagonal += matriz[i][matriz[i].length - 1 - i];
  }

  return sumaDiagonal;
}

export function encontrarMenorEnFilas(matriz: number[][]): number[] {
  let menoresFilas = matriz.map((fila) =>
    fila.reduce((menor, valor) => (menor < valor ? menor : valor), Infinity),
  );
  return menoresFilas;
}
