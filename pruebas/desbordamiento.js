const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

// Lista con n atenciones generadas
function crearLista(n) {
  const lista = new ListaEnlazada();
  for (let i = 1; i <= n; i++) {
    lista.agregarAlFinal({
      fecha: '01/01',
      motivo: 'Atención ' + i,
      veterinario: 'Dra. Ríos',
      costo: 1000,
    });
  }
  return lista;
}

const N = 100000;
const lista = crearLista(N);
console.log(`Lista creada con ${lista.obtenerTamanio()} atenciones`);

console.log('\n1. tamanioRecursivo() con 100.000 atenciones');
try {
  console.log('  resultado:', lista.tamanioRecursivo());
} catch (e) {
  console.log('  Falló:', e.constructor.name, '-', e.message);
}

console.log('\n2. Equivalentes iterativos con la misma lista');
console.log('  obtenerTamanio():', lista.obtenerTamanio());
let contador = 0;
lista.recorrer(() => { contador++; });
console.log('  contar con recorrer():', contador);

function funciona(n) {
  try {
    return crearLista(n).tamanioRecursivo() === n;
  } catch (e) {
    return false;
  }
}

console.log('\n3. ¿Cuántos nodos aguanta la pila de llamadas?');
let bajo = 1000;
let alto = N;
while (bajo < alto - 1) {
  const medio = Math.floor((bajo + alto) / 2);
  if (funciona(medio)) {
    bajo = medio;
  } else {
    alto = medio;
  }
}
console.log(`  Funciona con ${bajo} nodos y falla con ${alto} (límite aproximado en esta ejecución)`);