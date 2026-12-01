const ListaEnlazada = require('../src/ListaEnlazada');

function mostrar(lista) {
  const cabeza = lista.cabeza ? lista.cabeza.dato : null;
  const cola = lista.cola ? lista.cola.dato : null;
  console.log('cabeza:', cabeza, '| cola:', cola, '| tamanio:', lista.tamanio, '| datos:', lista.aArreglo());
}

// Caso 1: vacía + inicio
console.log('--- Caso 1: vacía + inicio');
let lista = new ListaEnlazada();
mostrar(lista);
lista.agregarAlInicio('X');
mostrar(lista);

// Caso 2: vacía + final
console.log('--- Caso 2: vacía + final');
lista = new ListaEnlazada();
mostrar(lista);
lista.agregarAlFinal('X');
mostrar(lista);

// Caso 3: un nodo + inicio
console.log('--- Caso 3: un nodo + inicio');
lista = new ListaEnlazada();
lista.agregarAlFinal('A');
mostrar(lista);
lista.agregarAlInicio('X');
mostrar(lista);

// Caso 4: un nodo + final
console.log('--- Caso 4: un nodo + final');
lista = new ListaEnlazada();
lista.agregarAlFinal('A');
mostrar(lista);
lista.agregarAlFinal('X');
mostrar(lista);

// Caso 5: varios nodos + inicio
console.log('--- Caso 5: varios nodos + inicio');
lista = new ListaEnlazada();
lista.agregarAlFinal('A');
lista.agregarAlFinal('B');
lista.agregarAlFinal('C');
mostrar(lista);
lista.agregarAlInicio('X');
mostrar(lista);

// Caso 6: varios nodos + final
console.log('--- Caso 6: varios nodos + final');
lista = new ListaEnlazada();
lista.agregarAlFinal('A');
lista.agregarAlFinal('B');
lista.agregarAlFinal('C');
mostrar(lista);
lista.agregarAlFinal('X');
mostrar(lista);