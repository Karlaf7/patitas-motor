const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');
const ListaEnlazada = require('./src/estructuras/ListaEnlazada');
const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPrecios,
  precioPaquete,
} = require('./src/dominio/catalogo');

const dinero = (n) => `$${n.toLocaleString('es-CO')}`;

function titulo(numero, texto) {
  console.log('');
  console.log('='.repeat(64));
  console.log(`${numero}. ${texto}`);
  console.log('='.repeat(64));
}

// ---------------------------------------------------------------
// 1. catálogo de servicios con su jerarquía
// ---------------------------------------------------------------
titulo(1, 'Catálogo de servicios');

listarCatalogo(catalogo);

console.log('');
console.log(`Servicios en total: ${contarServicios(catalogo)}`);
console.log(`Niveles de profundidad: ${profundidad(catalogo)}`);

// ---------------------------------------------------------------
// 2. Simulación de la mañana (08:00 - 12:00) con urgencias
// ---------------------------------------------------------------
titulo(2, 'Simulación de la mañana (08:00 - 12:00)');

function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, '0');
  const m = String(minutos % 60).padStart(2, '0');
  return `${h}:${m}`;
}

const INICIO = '08:00';
const FIN = '12:00';

// Ordenados por horaLlegada. Mía y Nala son urgencias que llegan cuando
const turnos = [
  { mascota: 'Lola',  tutor: 'Fernanda Muentes', horaLlegada: '08:00', motivo: 'Vacunación',        urgente: false, duracion: 15 },
  { mascota: 'Toby',  tutor: 'Andrés Mejía',     horaLlegada: '08:05', motivo: 'Control de peso',   urgente: false, duracion: 15 },
  { mascota: 'Rocky', tutor: 'Camilo Ruiz',      horaLlegada: '08:10', motivo: 'Desparasitación',   urgente: false, duracion: 15 },
  { mascota: 'Mía',   tutor: 'Laura Pérez',      horaLlegada: '08:15', motivo: 'Herida en la pata', urgente: true,  duracion: 15 },
  { mascota: 'Nala',  tutor: 'Sofía Gómez',      horaLlegada: '08:25', motivo: 'Intoxicación',      urgente: true,  duracion: 15 },
];

const recepcion = new Recepcion();
const editor = new Editor();
const atendidos = new ListaEnlazada(); 

let siguienteLlegada = 0;
let libreEn = 0;
let enAtencion = null;
let inicioAtencion = 0;

let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

for (let minuto = aMinutos(INICIO); minuto <= aMinutos(FIN); minuto++) {
  
  while (
    siguienteLlegada < turnos.length &&
    aMinutos(turnos[siguienteLlegada].horaLlegada) <= minuto
  ) {
    const t = turnos[siguienteLlegada];
    recepcion.registrarLlegada(t);
    console.log(`${aHora(minuto)}  Llega ${t.mascota}${t.urgente ? ' (URGENCIA)' : ''}`);
    siguienteLlegada++;
  }

  if (enAtencion !== null && minuto >= libreEn) {
    editor.agregar(enAtencion.mascota, {
      motivo: enAtencion.motivo,
      tutor: enAtencion.tutor,
      urgente: enAtencion.urgente,
      horaInicio: aHora(inicioAtencion),
      horaFin: aHora(libreEn),
    });
    enAtencion = null;
  }

  if (minuto >= libreEn && !recepcion.salaVacia()) {
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      const espera = minuto - aMinutos(turno.horaLlegada);
      console.log(
        `${aHora(minuto)}  Pasa ${turno.mascota}${turno.urgente ? ' (URGENCIA)' : ''} - espera ${espera} min`
      );

      atendidos.agregarAlFinal({
        mascota: turno.mascota,
        tipo: turno.urgente ? 'urgencia' : 'general',
        llegada: turno.horaLlegada,
        inicio: aHora(minuto),
        fin: aHora(minuto + turno.duracion),
        espera,
      });

      libreEn = minuto + turno.duracion;
      enAtencion = turno;
      inicioAtencion = minuto;

      if (turno.urgente) {
        esperaUrgencias += espera;
        cantidadUrgencias++;
      } else {
        esperaGenerales += espera;
        cantidadGenerales++;
      }
    }
  }
}

console.log('');
console.log('Orden final de atención:');
let orden = 1;
atendidos.recorrer((a) => {
  console.log(
    `  ${orden}. ${a.mascota} (${a.tipo}) - llegada ${a.llegada} | inicio ${a.inicio} | fin ${a.fin} | espera ${a.espera} min`
  );
  orden++;
});

console.log('');
console.log(
  'Espera promedio urgencias:',
  cantidadUrgencias === 0 ? 'sin atenciones' : `${esperaUrgencias / cantidadUrgencias} min`
);
console.log(
  'Espera promedio generales:',
  cantidadGenerales === 0 ? 'sin atenciones' : `${esperaGenerales / cantidadGenerales} min`
);

// ---------------------------------------------------------------
// 3. Corrección con deshacer y rehacer
// ---------------------------------------------------------------
titulo(3, 'Corrección con deshacer y rehacer');

// Tutor registrado de cada mascota (Pelusa es un paciente nuevo)
const tutores = { Pelusa: 'Diana Torres' };
turnos.forEach((t) => {
  tutores[t.mascota] = t.tutor;
});

function mostrarHistorial(mascota) {
  console.log(`  ${mascota}:`);
  let hay = false;
  editor.registro.obtenerHistorial(mascota).recorrer((a) => {
    hay = true;
    console.log(`    ${a.horaInicio}-${a.horaFin} ${a.motivo} (tutor: ${a.tutor})`);
  });
  if (!hay) {
    console.log('    (sin atenciones)');
  }
}

const atencionPelusa = {
  motivo: 'Control de vacunas',
  tutor: 'Diana Torres',
  urgente: false,
  horaInicio: '09:15',
  horaFin: '09:30',
};

console.log('a) La recepcionista registra la atención de Pelusa en Rocky (error):');
editor.agregar('Rocky', atencionPelusa);
mostrarHistorial('Rocky');

console.log('b) Se revisa que el tutor de la atención coincida con el de la mascota:');
const errorDetectado = atencionPelusa.tutor !== tutores.Rocky;
console.log(
  `  tutor de la atención: ${atencionPelusa.tutor} | tutor de Rocky: ${tutores.Rocky} -> ` +
    (errorDetectado ? 'ERROR: no coinciden' : 'correcto')
);

if (errorDetectado) {
  console.log('c) deshacer(): se quita la atención de Rocky:');
  console.log(`  deshacer devuelve: ${editor.deshacer()}`);
  mostrarHistorial('Rocky');

  console.log('d) rehacer(): la atención equivocada vuelve (la acción deshecha se puede repetir):');
  console.log(`  rehacer devuelve: ${editor.rehacer()}`);
  mostrarHistorial('Rocky');

  console.log('e) deshacer() otra vez, para dejar a Rocky sin el error:');
  console.log(`  deshacer devuelve: ${editor.deshacer()}`);
  mostrarHistorial('Rocky');
}

console.log('f) Se registra la atención en la mascota correcta (Pelusa):');
editor.agregar('Pelusa', atencionPelusa);
mostrarHistorial('Pelusa');

console.log('g) Una acción nueva vacía la pila de rehacer, así que ya no hay nada que rehacer:');
console.log(`  rehacer devuelve: ${editor.rehacer()}`);

// ---------------------------------------------------------------
// 4. Historiales finales
// ---------------------------------------------------------------
titulo(4, 'Historiales finales');

let totalAtenciones = 0;
editor.registro.historiales.forEach((historial, mascota) => {
  const cantidad = historial.obtenerTamanio();
  totalAtenciones += cantidad;
  console.log(`${mascota} (${cantidad} ${cantidad === 1 ? 'atención' : 'atenciones'}):`);
  historial.recorrer((a) => {
    console.log(
      `  ${a.horaInicio}-${a.horaFin} ${a.motivo}${a.urgente ? ' (urgencia)' : ''} - tutor: ${a.tutor}`
    );
  });
});
console.log('');
console.log(`Total de atenciones registradas: ${totalAtenciones}`);

// ---------------------------------------------------------------
// 5. Búsqueda de un servicio: ruta y precio de paquete
// ---------------------------------------------------------------
titulo(5, 'Búsqueda de un servicio');

// Devuelve la categoría con ese nombre (recursivo), o null
function buscarCategoria(categoria, nombre) {
  if (categoria.nombre === nombre) {
    return categoria;
  }
  for (const sub of categoria.subcategorias) {
    const encontrada = buscarCategoria(sub, nombre);
    if (encontrada !== null) {
      return encontrada;
    }
  }
  return null;
}

function consultarServicio(nombre) {
  console.log(`Buscando: "${nombre}"`);
  const servicio = buscarServicio(catalogo, nombre);
  const ruta = rutaDeServicio(catalogo, nombre);

  if (servicio === null || ruta === null) {
    console.log('  No existe ese servicio en el catálogo.');
    return;
  }

  // La categoría que lo contiene es el penúltimo elemento de la ruta
  const nombreCategoria = ruta[ruta.length - 2];
  const categoria = buscarCategoria(catalogo, nombreCategoria);
  const suma = sumarPrecios(categoria);
  const paquete = precioPaquete(categoria);

  console.log(`  Ruta: ${ruta.join(' > ')}`);
  console.log(`  Precio del servicio: ${dinero(servicio.precio)}`);
  console.log(
    `  Paquete de "${categoria.nombre}" (todos sus servicios, con 10 % de descuento): ` +
      `${dinero(suma)} -> ${dinero(paquete)}`
  );
}

consultarServicio('Cardiología');
console.log('');
consultarServicio('Radiografía');