const ListaEnlazada = require('../src/ListaEnlazada');

function revisar(nombre, obtenido, esperado) {
  if (obtenido === esperado) {
    console.log('  OK    ', nombre, '=', obtenido);
  } else {
    console.log('  ERROR ', nombre, '= obtenido', obtenido, '| esperado', esperado);
  }
}

// Revisa cabeza, cola, tamanio y el orden de los datos
function verificar(lista, cabeza, cola, tamanio, datos) {
  revisar('cabeza', lista.cabeza ? lista.cabeza.dato : null, cabeza);
  revisar('cola', lista.cola ? lista.cola.dato : null, cola);
  revisar('tamanio', lista.tamanio, tamanio);
  revisar('datos', lista.aArreglo().join(','), datos.join(','));
}

function crearLista() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  return lista;
}

// eliminar en una lista vacía
console.log('eliminar en lista vacía');
let lista = new ListaEnlazada();
revisar('eliminado', lista.eliminar((d) => d === 'A'), null);
verificar(lista, null, null, 0, []);

// eliminar el único nodo
console.log('eliminar el único nodo');
lista = new ListaEnlazada();
lista.agregarAlFinal('A');
verificar(lista, 'A', 'A', 1, ['A']);
revisar('eliminado', lista.eliminar((d) => d === 'A'), 'A');
verificar(lista, null, null, 0, []);

// eliminar la cabeza
console.log('eliminar la cabeza');
lista = crearLista();
verificar(lista, 'A', 'C', 3, ['A', 'B', 'C']);
revisar('eliminado', lista.eliminar((d) => d === 'A'), 'A');
verificar(lista, 'B', 'C', 2, ['B', 'C']);

// eliminar la cola
console.log('eliminar la cola');
lista = crearLista();
verificar(lista, 'A', 'C', 3, ['A', 'B', 'C']);
revisar('eliminado', lista.eliminar((d) => d === 'C'), 'C');
verificar(lista, 'A', 'B', 2, ['A', 'B']);
lista.agregarAlFinal('X'); 
verificar(lista, 'A', 'X', 3, ['A', 'B', 'X']);

// eliminar algo que no existe
console.log('eliminar algo que no existe');
lista = crearLista();
verificar(lista, 'A', 'C', 3, ['A', 'B', 'C']);
revisar('eliminado', lista.eliminar((d) => d === 'Z'), null);
verificar(lista, 'A', 'C', 3, ['A', 'B', 'C']);

// insertar después de la cola
console.log('insertar después de la cola');
lista = crearLista();
verificar(lista, 'A', 'C', 3, ['A', 'B', 'C']);
revisar('insertado', lista.insertarDespuesDe((d) => d === 'C', 'X'), true);
verificar(lista, 'A', 'X', 4, ['A', 'B', 'C', 'X']);
lista.agregarAlFinal('Y'); 
verificar(lista, 'A', 'Y', 5, ['A', 'B', 'C', 'X', 'Y']);