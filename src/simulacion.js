const Recepcion = require('./Recepcion');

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

const turnos = [
  { mascota: 'Lola',  tutor: 'Fernanda Muentes', horaLlegada: '08:00', motivo: 'Vacunación',       urgente: false, duracion: 15 },
  { mascota: 'Toby',  tutor: 'Andrés Mejía',     horaLlegada: '08:15', motivo: 'Control de peso',  urgente: false, duracion: 15 },
  { mascota: 'Mía',   tutor: 'Laura Pérez',      horaLlegada: '08:30', motivo: 'Herida en la pata', urgente: true,  duracion: 15 },
  { mascota: 'Rocky', tutor: 'Camilo Ruiz',      horaLlegada: '08:45', motivo: 'Desparasitación',  urgente: false, duracion: 15 },
  { mascota: 'Nala',  tutor: 'Sofía Gómez',      horaLlegada: '09:00', motivo: 'Intoxicación',     urgente: true,  duracion: 15 },
];

const recepcion = new Recepcion();
let siguienteLlegada = 0; 
let libreEn = 0;
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;          

for (let minuto = aMinutos(INICIO); minuto <= aMinutos(FIN); minuto++) {
  
  while (
    siguienteLlegada < turnos.length &&
    aMinutos(turnos[siguienteLlegada].horaLlegada) <= minuto
  ) {
    recepcion.registrarLlegada(turnos[siguienteLlegada]);
    siguienteLlegada++;
  }

  if (minuto >= libreEn) {
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      const tipo = turno.urgente ? 'urgencia' : 'general';
      const espera = minuto - aMinutos(turno.horaLlegada);
      console.log(
        `${turno.mascota} (${tipo}) - llegada: ${turno.horaLlegada} | atención: ${aHora(minuto)} | espera: ${espera} min`
      );
      libreEn = minuto + turno.duracion;
      if (turno.urgente) {
        esperaUrgencias += espera;
        cantidadUrgencias++;
      } 
      else {
        esperaGenerales += espera;
        cantidadGenerales++;
      }
    }
  }
}

console.log('');
console.log(
  'Espera promedio urgencias:',
  cantidadUrgencias === 0 ? 'sin atenciones' : `${esperaUrgencias / cantidadUrgencias} min`
);
console.log(
  'Espera promedio generales:',
  cantidadGenerales === 0 ? 'sin atenciones' : `${esperaGenerales / cantidadGenerales} min`
);