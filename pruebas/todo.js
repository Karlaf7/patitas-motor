const Nodo = require('../src/Nodo');
const ListaEnlazada = require('../src/ListaEnlazada');
const RegistroClinico = require('../src/RegistroClinico');
const Cola = require('../src/Cola');
const Pila = require('../src/Pila');
const Recepcion = require('../src/Recepcion');
const Editor = require('../src/Editor');
const {
  catalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/catalogo');

let total = 0;
let fallas = 0;

// Compara con JSON para poder revisar arreglos y objetos
function igual(obtenido, esperado) {
  return JSON.stringify(obtenido) === JSON.stringify(esperado);
}

function probar(nombre, obtenido, esperado) {
  total++;
  if (igual(obtenido, esperado)) {
    console.log(`  OK     ${nombre}`);
  } else {
    fallas++;
    console.log(`  FALLA  ${nombre}`);
    console.log(`           obtenido: ${JSON.stringify(obtenido)}`);
    console.log(`           esperado: ${JSON.stringify(esperado)}`);
  }
}

// Ejecuta una función sin dejar pasar sus console.log (p. ej. el aviso de sala vacía)
function enSilencio(fn) {
  const original = console.log;
  console.log = () => {};
  try {
    return fn();
  } finally {
    console.log = original;
  }
}

function seccion(texto) {
  console.log('');
  console.log(texto);
}

// ---------------------------------------------------------------
seccion('Nodo');
// ---------------------------------------------------------------
{
  const n = new Nodo('A');
  probar('normal: guarda el dato', n.dato, 'A');
  probar('borde: un nodo nuevo no apunta a nada', n.siguiente, null);
}

// ---------------------------------------------------------------
seccion('ListaEnlazada');
// ---------------------------------------------------------------
{
  // Normal: agregar al inicio y al final
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  lista.agregarAlInicio('A');
  probar('normal: orden A,B,C', lista.aArreglo(), ['A', 'B', 'C']);
  probar('normal: cabeza, cola y tamaño', [lista.cabeza.dato, lista.cola.dato, lista.obtenerTamanio()], ['A', 'C', 3]);

  // Normal: insertar y eliminar en el medio
  lista.insertarDespuesDe((d) => d === 'A', 'X');
  probar('normal: insertarDespuesDe A', lista.aArreglo(), ['A', 'X', 'B', 'C']);
  probar('normal: eliminar devuelve el dato', lista.eliminar((d) => d === 'X'), 'X');
  probar('normal: queda A,B,C', lista.aArreglo(), ['A', 'B', 'C']);

  // Borde: lista vacía
  const vacia = new ListaEnlazada();
  probar('borde: lista vacía', [vacia.estaVacia(), vacia.cabeza, vacia.cola, vacia.obtenerTamanio()], [true, null, null, 0]);
  probar('borde: eliminar en lista vacía devuelve null', vacia.eliminar(() => true), null);
  probar('borde: buscar en lista vacía devuelve null', vacia.buscar(() => true), null);

  // Borde: eliminar el único nodo deja cabeza y cola en null
  const unica = new ListaEnlazada();
  unica.agregarAlFinal('A');
  unica.eliminar((d) => d === 'A');
  probar('borde: eliminar el único nodo', [unica.cabeza, unica.cola, unica.obtenerTamanio()], [null, null, 0]);

  // Borde: eliminar la cola actualiza la cola; insertar tras la cola la mueve
  const l2 = new ListaEnlazada();
  l2.agregarAlFinal('A');
  l2.agregarAlFinal('B');
  l2.eliminar((d) => d === 'B');
  probar('borde: eliminar la cola mueve la cola a A', l2.cola.dato, 'A');
  l2.insertarDespuesDe((d) => d === 'A', 'Z');
  probar('borde: insertar tras la cola la actualiza', [l2.cola.dato, l2.aArreglo()], ['Z', ['A', 'Z']]);
  probar('borde: insertarDespuesDe inexistente devuelve false', l2.insertarDespuesDe((d) => d === 'Q', 'W'), false);

  // Recursivas: normal y borde
  const costos = new ListaEnlazada();
  costos.agregarAlFinal({ motivo: 'Vacunación', costo: 85000 });
  costos.agregarAlFinal({ motivo: 'Control', costo: 40000 });
  probar('normal: tamanioRecursivo', costos.tamanioRecursivo(), 2);
  probar('normal: costoTotalRecursivo', costos.costoTotalRecursivo(), 125000);
  probar('normal: buscarRecursivo', costos.buscarRecursivo((a) => a.motivo === 'Control').costo, 40000);
  probar('borde: recursivas con lista vacía', [vacia.tamanioRecursivo(), vacia.costoTotalRecursivo(), vacia.buscarRecursivo(() => true)], [0, 0, null]);
}

// ---------------------------------------------------------------
seccion('RegistroClinico');
// ---------------------------------------------------------------
{
  const registro = new RegistroClinico();
  registro.registrarAtencion('Lola', { motivo: 'Vacunación' });
  registro.registrarAtencion('Lola', { motivo: 'Control' });
  registro.registrarAtencion('Toby', { motivo: 'Peso' });
  probar('normal: historial de Lola en orden', registro.obtenerHistorial('Lola').aArreglo().map((a) => a.motivo), ['Vacunación', 'Control']);
  probar('normal: los historiales son independientes', registro.obtenerHistorial('Toby').obtenerTamanio(), 1);

  const h = registro.obtenerHistorial('Nueva');
  probar('borde: mascota sin atenciones crea un historial vacío', [h.estaVacia(), registro.historiales.has('Nueva')], [true, true]);
}

// ---------------------------------------------------------------
seccion('Cola');
// ---------------------------------------------------------------
{
  const cola = new Cola();
  cola.encolar(1);
  cola.encolar(2);
  cola.encolar(3);
  probar('normal: verFrente y tamaño', [cola.verFrente(), cola.tamanio()], [1, 3]);
  probar('normal: sale en orden FIFO', [cola.desencolar(), cola.desencolar(), cola.desencolar()], [1, 2, 3]);

  probar('borde: cola vacía tras sacar todo', [cola.estaVacia(), cola.frente, cola.final], [true, null, null]);
  probar('borde: desencolar en cola vacía devuelve null', cola.desencolar(), null);
  probar('borde: verFrente en cola vacía devuelve null', cola.verFrente(), null);

  // Borde: se puede volver a usar después de vaciarla
  cola.encolar('X');
  probar('borde: reutilizar la cola después de vaciarla', [cola.verFrente(), cola.tamanio()], ['X', 1]);
}

// ---------------------------------------------------------------
seccion('Pila');
// ---------------------------------------------------------------
{
  const pila = new Pila();
  pila.apilar('a');
  pila.apilar('b');
  pila.apilar('c');
  probar('normal: verTope y tamaño', [pila.verTope(), pila.tamanio()], ['c', 3]);
  probar('normal: sale en orden LIFO', [pila.desapilar(), pila.desapilar(), pila.desapilar()], ['c', 'b', 'a']);

  probar('borde: pila vacía tras sacar todo', [pila.estaVacia(), pila.tope], [true, null]);
  probar('borde: desapilar en pila vacía devuelve null', pila.desapilar(), null);
  probar('borde: verTope en pila vacía devuelve null', pila.verTope(), null);
}

// ---------------------------------------------------------------
seccion('Recepcion');
// ---------------------------------------------------------------
{
  const r = new Recepcion();
  r.registrarLlegada({ mascota: 'Lola', urgente: false });
  r.registrarLlegada({ mascota: 'Toby', urgente: false });
  r.registrarLlegada({ mascota: 'Mía', urgente: true });
  probar('normal: la urgencia pasa antes que los generales', r.llamarSiguiente().mascota, 'Mía');
  probar('normal: los generales salen en orden de llegada', [r.llamarSiguiente().mascota, r.llamarSiguiente().mascota], ['Lola', 'Toby']);

  probar('borde: sala vacía', r.salaVacia(), true);
  probar('borde: llamarSiguiente con la sala vacía devuelve null', enSilencio(() => r.llamarSiguiente()), null);
}

// ---------------------------------------------------------------
seccion('Editor (deshacer y rehacer)');
// ---------------------------------------------------------------
{
  const motivos = (editor, mascota) => editor.registro.obtenerHistorial(mascota).aArreglo().map((a) => a.motivo);

  const e = new Editor();
  e.agregar('Rocky', { motivo: 'A' });
  e.agregar('Rocky', { motivo: 'B' });
  probar('normal: agregar', motivos(e, 'Rocky'), ['A', 'B']);
  probar('normal: deshacer quita la última', [e.deshacer(), motivos(e, 'Rocky')], [true, ['A']]);
  probar('normal: rehacer la devuelve', [e.rehacer(), motivos(e, 'Rocky')], [true, ['A', 'B']]);

  // Normal: eliminar y deshacer devuelve la atención a su lugar
  e.agregar('Rocky', { motivo: 'C' });
  const eliminada = e.eliminar('Rocky', (a) => a.motivo === 'B');
  probar('normal: eliminar devuelve la atención', eliminada ? eliminada.motivo : null, 'B');
  probar('normal: deshacer eliminar la regresa a su posición', [e.deshacer(), motivos(e, 'Rocky')], [true, ['A', 'B', 'C']]);

  // Borde: eliminar la primera atención y deshacer la regresa al inicio
  e.eliminar('Rocky', (a) => a.motivo === 'A');
  e.deshacer();
  probar('borde: deshacer eliminar la primera la regresa al inicio', motivos(e, 'Rocky'), ['A', 'B', 'C']);

  // Borde: una acción nueva vacía la pila de rehacer
  e.deshacer();
  e.agregar('Rocky', { motivo: 'D' });
  probar('borde: acción nueva vacía rehacer', e.rehacer(), false);

  // Borde: nada que deshacer ni rehacer
  const vacio = new Editor();
  probar('borde: deshacer sin acciones devuelve false', vacio.deshacer(), false);
  probar('borde: rehacer sin acciones devuelve false', vacio.rehacer(), false);

  // Borde: eliminar algo que no existe no deja nada para deshacer
  probar('borde: eliminar de una mascota desconocida devuelve null', vacio.eliminar('Nadie', () => true), null);
  vacio.agregar('Lola', { motivo: 'X' });
  probar('borde: eliminar una atención inexistente devuelve null', vacio.eliminar('Lola', (a) => a.motivo === 'Q'), null);
  probar('borde: esa eliminación fallida no se apila', [vacio.deshacer(), vacio.deshacer()], [true, false]);
}

// ---------------------------------------------------------------
seccion('Catálogo (recursión)');
// ---------------------------------------------------------------
{
  probar('normal: contarServicios del catálogo completo', contarServicios(catalogo), 10);
  probar('normal: profundidad', profundidad(catalogo), 4);
  probar('normal: rutaDeServicio', rutaDeServicio(catalogo, 'Cardiología'), ['Patitas', 'Consultas', 'Especializada', 'Cardiología']);
  probar('normal: serviciosEnRango', serviciosEnRango(catalogo, 100000, 140000).map((s) => s.nombre), ['Dermatología', 'Cardiología', 'Examen de fondo de ojo']);

  const hoja = { nombre: 'Hoja', servicios: [{ nombre: 'S', precio: 1000 }], subcategorias: [] };
  probar('borde: categoría sin subcategorías (caso base)', [contarServicios(hoja), profundidad(hoja)], [1, 1]);
  probar('borde: buscarServicio inexistente devuelve null', buscarServicio(catalogo, 'Radiografía'), null);
  probar('borde: rutaDeServicio inexistente devuelve null', rutaDeServicio(catalogo, 'Radiografía'), null);
  probar('borde: serviciosEnRango sin resultados', serviciosEnRango(catalogo, 1, 2), []);

  // El descuento del 10 % se aplica una sola vez, aunque haya varios niveles
  const oftalmologia = { nombre: 'Oftalmología', servicios: [{ nombre: 'Examen', precio: 140000 }], subcategorias: [] };
  const anidada = {
    nombre: 'A', servicios: [],
    subcategorias: [{ nombre: 'B', servicios: [],
      subcategorias: [{ nombre: 'C', servicios: [], subcategorias: [oftalmologia] }] }],
  };
  probar('borde: precioPaquete aplica el descuento una sola vez (4 niveles)', precioPaquete(anidada), 126000);
}

// ---------------------------------------------------------------
console.log('');
console.log('='.repeat(48));
if (fallas === 0) {
  console.log(`OK: pasaron las ${total} pruebas.`);
} else {
  console.log(`FALLA: ${fallas} de ${total} pruebas fallaron.`);
  process.exitCode = 1;
}