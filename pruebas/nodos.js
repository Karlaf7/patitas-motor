const Nodo = require('../src/Nodo');

const nodo1 = new Nodo({
  fecha: '02/02',
  motivo: 'Vacunación',
  veterinario: 'Dra. Ríos',
  costo: 85000,
});

const nodo2 = new Nodo({
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000,
});

const nodo3 = new Nodo({
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000,
});

// Enlazar los nodos en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primer nodo
const cabeza = nodo1;
// nodo1.siguiente = null; // se pierde el enlace

// Recorrido 1: imprimir cada atención
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} - ${motivo} - ${veterinario} - $${costo}`);
  actual = actual.siguiente;
}

// Recorrido 2: calcular el costo total del historial
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${total}`);
