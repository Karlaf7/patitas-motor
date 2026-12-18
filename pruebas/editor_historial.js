const Editor = require('../src/dominio/Editor');

function revisar(nombre, obtenido, esperado) {
  if (obtenido === esperado) {
    console.log('  OK    ', nombre, '=', obtenido);
  } else {
    console.log('  ERROR ', nombre, '= obtenido', obtenido, '| esperado', esperado);
  }
}

const editor = new Editor();

// Revisa el historial de Lola: datos, orden, cola, tamanio
function verificar(paso, esperado) {
  console.log(paso);
  const historial = editor.registro.obtenerHistorial('Lola');
  const datos = historial.aArreglo().map((a) => a.motivo);

  revisar('historial', datos.join(','), esperado.join(','));
  revisar('tamanio', historial.tamanio, esperado.length);
  revisar('cabeza', historial.cabeza ? historial.cabeza.dato.motivo : null, esperado.length ? esperado[0] : null);
  revisar('cola', historial.cola ? historial.cola.dato.motivo : null, esperado.length ? esperado[esperado.length - 1] : null);
  if (historial.cola !== null) {
    revisar('cola.siguiente', historial.cola.siguiente, null);
  }
}

const A = { motivo: 'A' };
const B = { motivo: 'B' };
const C = { motivo: 'C' };

editor.agregar('Lola', A);
verificar('1. agregar A', ['A']);

editor.agregar('Lola', B);
verificar('2. agregar B', ['A', 'B']);

editor.eliminar('Lola', (a) => a.motivo === 'A');
verificar('3. eliminar A', ['B']);

editor.deshacer();
verificar('4. deshacer', ['A', 'B']);

editor.deshacer();
verificar('5. deshacer', ['A']);

editor.rehacer();
verificar('6. rehacer', ['A', 'B']);

editor.agregar('Lola', C);
verificar('7. agregar C', ['A', 'B', 'C']);

// El último rehacer no debe hacer nada
const tamDeshacerAntes = editor.paraDeshacer.tamanio();
const resultado = editor.rehacer();
verificar('8. rehacer (no debe hacer nada)', ['A', 'B', 'C']);
revisar('rehacer devuelve', resultado, false);
revisar('pila rehacer vacía', editor.paraRehacer.estaVacia(), true);
revisar('pila deshacer sin cambios', editor.paraDeshacer.tamanio(), tamDeshacerAntes);