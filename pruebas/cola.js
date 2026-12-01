const Cola = require('../src/Cola');

function mostrar(cola) {
  const frente = cola.verFrente();
  console.log('frente:', frente ? frente.mascota : null, '| final:', cola.final ? cola.final.dato.mascota : null, '| tamanio:', cola.tamanio());
}

const cola = new Cola();

console.log('Cola vacía');
mostrar(cola);
console.log('estaVacia:', cola.estaVacia());

console.log('Encolar cinco turnos');
cola.encolar({ mascota: 'Lola', tutor: 'Fernanda Muentes', horaLlegada: '08:00', motivo: 'Vacunación' });
mostrar(cola);
cola.encolar({ mascota: 'Toby', tutor: 'Andrés Mejía', horaLlegada: '08:15', motivo: 'Control de peso' });
mostrar(cola);
cola.encolar({ mascota: 'Mía', tutor: 'Laura Pérez', horaLlegada: '08:30', motivo: 'Limpieza dental' });
mostrar(cola);
cola.encolar({ mascota: 'Rocky', tutor: 'Camilo Ruiz', horaLlegada: '08:45', motivo: 'Desparasitación' });
mostrar(cola);
cola.encolar({ mascota: 'Nala', tutor: 'Sofía Gómez', horaLlegada: '09:00', motivo: 'Revisión general' });
mostrar(cola);
console.log('estaVacia:', cola.estaVacia());

console.log('Desencolar en orden de llegada');
while (!cola.estaVacia()) {
  const turno = cola.desencolar();
  console.log(`Atiende a ${turno.mascota} (${turno.tutor}, llegó ${turno.horaLlegada}) - ${turno.motivo}`);
  mostrar(cola);
}

console.log('Desencolar con la cola vacía');
console.log('desencolar:', cola.desencolar());
mostrar(cola);