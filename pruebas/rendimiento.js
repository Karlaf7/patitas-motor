const Cola = require('../src/Cola');

const N = 100000;

function turno(i) {
  return { mascota: 'Mascota' + i, tutor: 'Tutor' + i, horaLlegada: '08:00', motivo: 'Control' };
}

function medir(nombre, funcion) {
  console.time(nombre);
  funcion();
  console.timeEnd(nombre);
}

// Mi Cola (lista enlazada)
const cola = new Cola();
console.log(`--- ${N} turnos`);
medir('Cola: encolar', () => {
  for (let i = 0; i < N; i++) cola.encolar(turno(i));
});
medir('Cola: desencolar', () => {
  for (let i = 0; i < N; i++) cola.desencolar();
});

// Arreglo con push y shift
const arreglo = [];
medir('Arreglo: push', () => {
  for (let i = 0; i < N; i++) arreglo.push(turno(i));
});
medir('Arreglo: shift', () => {
  for (let i = 0; i < N; i++) arreglo.shift();
});