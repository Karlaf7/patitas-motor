const Recepcion = require('./dominio/Recepcion');
const Editor = require('./dominio/Editor');
const ListaEnlazada = require('./estructuras/ListaEnlazada');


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

// Ordenados por horaLlegada. duracion va en minutos.
const turnos = [
  { mascota: 'Lola',  tutor: 'Fernanda Muentes', horaLlegada: '08:00', motivo: 'Vacunación',       urgente: false, duracion: 15 },
  { mascota: 'Toby',  tutor: 'Andrés Mejía',     horaLlegada: '08:15', motivo: 'Control de peso',  urgente: false, duracion: 15 },
  { mascota: 'Mía',   tutor: 'Laura Pérez',      horaLlegada: '08:30', motivo: 'Herida en la pata', urgente: true,  duracion: 15 },
  { mascota: 'Rocky', tutor: 'Camilo Ruiz',      horaLlegada: '08:45', motivo: 'Desparasitación',  urgente: false, duracion: 15 },
  { mascota: 'Nala',  tutor: 'Sofía Gómez',      horaLlegada: '09:00', motivo: 'Intoxicación',     urgente: true,  duracion: 15 },
];

const recepcion = new Recepcion();
const editor = new Editor();
const atendidos = new ListaEnlazada(); // orden de atención, para el reporte final

let siguienteLlegada = 0; 
let libreEn = 0;          
let enAtencion = null;    
let inicioAtencion = 0;   

// Para el promedio de espera de cada tipo
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

for (let minuto = aMinutos(INICIO); minuto <= aMinutos(FIN); minuto++) {
  // Registrar las llegadas que ocurren en este minuto
  while (
    siguienteLlegada < turnos.length &&
    aMinutos(turnos[siguienteLlegada].horaLlegada) <= minuto
  ) {
    recepcion.registrarLlegada(turnos[siguienteLlegada]);
    siguienteLlegada++;
  }

  // Si la atención en curso terminó, registrarla en el historial de la mascota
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

  // Si el consultorio está libre, llamar al siguiente
    if (minuto >= libreEn && !recepcion.salaVacia()) {
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      const espera = minuto - aMinutos(turno.horaLlegada);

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

console.log(` Reporte de atención (${INICIO} - ${FIN}) `);
let orden = 1;
atendidos.recorrer((a) => {
  console.log(
    `${orden}. ${a.mascota} (${a.tipo}) - llegada: ${a.llegada} | inicio: ${a.inicio} | fin: ${a.fin} | espera: ${a.espera} min`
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

console.log('');
console.log(' Historial actualizado ');
editor.registro.historiales.forEach((historial, mascota) => {
  console.log(`${mascota}:`);
  historial.recorrer((a) => {
    console.log(`  ${a.horaInicio}-${a.horaFin} ${a.motivo}${a.urgente ? ' (urgencia)' : ''}`);
  });
});


// Error de la recepcionista: corregirlo con deshacer
console.log('');
console.log(' Error de la recepcionista ');

// Tutor registrado de cada mascota (Pelusa es un paciente nuevo, llegó a las 09:15)
const tutores = { Pelusa: 'Diana Torres' };
turnos.forEach((t) => {
  tutores[t.mascota] = t.tutor;
});

function mostrarHistorial(mascota) {
  console.log(`  ${mascota}:`);
  editor.registro.obtenerHistorial(mascota).recorrer((a) => {
    console.log(`    ${a.horaInicio}-${a.horaFin} ${a.motivo} (tutor: ${a.tutor})`);
  });
}

const atencionPelusa = {
  motivo: 'Control de vacunas',
  tutor: 'Diana Torres',
  urgente: false,
  horaInicio: '09:15',
  horaFin: '09:30',
};

console.log('1. La recepcionista registra la atención de Pelusa en Rocky (error):');
editor.agregar('Rocky', atencionPelusa);
mostrarHistorial('Rocky');

console.log('2. Se revisa que el tutor de la atención coincida con el de la mascota:');
const errorDetectado = atencionPelusa.tutor !== tutores.Rocky;
console.log(
  `  tutor de la atención: ${atencionPelusa.tutor} | tutor de Rocky: ${tutores.Rocky} -> ` +
    (errorDetectado ? 'ERROR: no coinciden' : 'correcto')
);

if (errorDetectado) {
  console.log('3. Se corrige con deshacer:');
  editor.deshacer();
  mostrarHistorial('Rocky');
}

console.log('4. Se registra la atención correcta en Pelusa:');
editor.agregar('Pelusa', atencionPelusa);
mostrarHistorial('Pelusa');