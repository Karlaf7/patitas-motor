const Editor = require('../src/dominio/Editor');

const editor = new Editor();
const A = { motivo: 'A' };
const B = { motivo: 'B' };
const C = { motivo: 'C' };

// Devuelve el contenido de una pila, con el tope a la izquierda
function contenido(pila) {
  const acciones = [];
  let nodo = pila.tope;
  while (nodo !== null) {
    acciones.push(nodo.dato.tipo + ' ' + nodo.dato.atencion.motivo);
    nodo = nodo.siguiente;
  }
  return acciones.length === 0 ? '(vacía)' : acciones.join(', ');
}

function mostrar(paso) {
  const historial = editor.registro.obtenerHistorial('Lola').aArreglo().map((a) => a.motivo);
  console.log(paso);
  console.log('  historial: ', historial.join(', ') || '(vacío)');
  console.log('  deshacer:  ', contenido(editor.paraDeshacer));
  console.log('  rehacer:   ', contenido(editor.paraRehacer));
}

editor.agregar('Lola', A);
mostrar('1. agregar A');
editor.agregar('Lola', B);
mostrar('2. agregar B');
editor.eliminar('Lola', (a) => a === A);
mostrar('3. eliminar A');
editor.deshacer();
mostrar('4. deshacer');
editor.deshacer();
mostrar('5. deshacer');
editor.rehacer();
mostrar('6. rehacer');
editor.agregar('Lola', C);
mostrar('7. agregar C');
editor.rehacer();
mostrar('8. rehacer');