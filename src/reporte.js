const RegistroClinico = require('./RegistroClinico');

const datos = [
  { mascota: 'Lola', fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Lola', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
  { mascota: 'Lola', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
];

const registro = new RegistroClinico();

datos.forEach(({ mascota, ...atencion }) => {
  registro.registrarAtencion(mascota, atencion);
});

registro.historiales.forEach((historial, mascota) => {
  console.log(`${mascota}`);

  let total = 0;
  historial.recorrer((a) => {
    console.log(`${a.fecha} - ${a.motivo} - ${a.veterinario} - $${a.costo.toLocaleString('es-CO')}`);
    total += a.costo;
  });

  console.log(`Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`Costo total: $${total.toLocaleString('es-CO')}`)
  
  let totalVacunas = 0;
  historial.recorrer((a) => {
    if (a.motivo === 'Vacunación') totalVacunas++;
  });

  let vistas = 0;
  const ultima = historial.buscar((a) => {
    if (a.motivo === 'Vacunación') {
      vistas++;
      return vistas === totalVacunas;
    }
    return false;
  });

  console.log(`Última vacunación: ${ultima ? ultima.fecha : 'sin registro'}`);
  console.log('');
});