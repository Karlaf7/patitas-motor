const RegistroClinico = require('../src/RegistroClinico');

const datos = [
  { mascota: 'Lola', fecha: '02/02', motivo: 'Vacunación',        veterinario: 'Dra. Ríos',  costo: 85000 },
  { mascota: 'Lola', fecha: '15/03', motivo: 'Control de peso',   veterinario: 'Dr. Gómez',  costo: 40000 },
  { mascota: 'Lola', fecha: '20/05', motivo: 'Limpieza dental',   veterinario: 'Dra. Ríos',  costo: 150000 },
  { mascota: 'Toby', fecha: '10/01', motivo: 'Vacunación',        veterinario: 'Dr. Gómez',  costo: 85000 },
  { mascota: 'Toby', fecha: '15/03', motivo: 'Control de peso',   veterinario: 'Dr. Gómez',  costo: 40000 },
  { mascota: 'Toby', fecha: '07/06', motivo: 'Vacunación',        veterinario: 'Dra. Ríos',  costo: 90000 },
  { mascota: 'Mía',  fecha: '30/04', motivo: 'Herida en la pata', veterinario: 'Dra. Ríos',  costo: 120000 },
];

const registro = new RegistroClinico();
datos.forEach(({ mascota, ...atencion }) => registro.registrarAtencion(mascota, atencion));

let fallos = 0;
function comparar(descripcion, recursivo, iterativo) {
  const ok = JSON.stringify(recursivo) === JSON.stringify(iterativo);
  if (!ok) fallos++;
  console.log(`  ${ok ? 'OK    ' : 'FALLA '} ${descripcion}: recursivo = ${JSON.stringify(recursivo)} | iterativo = ${JSON.stringify(iterativo)}`);
}

function capturar(funcion) {
  const lineas = [];
  const original = console.log;
  console.log = (t) => lineas.push(t);
  funcion();
  console.log = original;
  return lineas;
}

const formato = (a) => `${a.fecha} - ${a.motivo} - ${a.veterinario} - $${a.costo.toLocaleString('es-CO')}`;

const busquedas = [
  ['motivo Vacunación (primera coincidencia)', (a) => a.motivo === 'Vacunación'],
  ['motivo Limpieza dental',                   (a) => a.motivo === 'Limpieza dental'],
  ['motivo Herida en la pata',                 (a) => a.motivo === 'Herida en la pata'],
  ['costo > 100000',                           (a) => a.costo > 100000],
  ['fecha 15/03',                              (a) => a.fecha === '15/03'],
  ['motivo Cirugía (no existe)',               (a) => a.motivo === 'Cirugía'],
];

for (const mascota of ['Lola', 'Toby', 'Mía']) {
  const h = registro.obtenerHistorial(mascota);
  console.log(`\n=== ${mascota} (${h.aArreglo().length} atenciones) ===`);

  let contador = 0;
  h.recorrer(() => { contador++; });
  comparar('tamanioRecursivo vs obtenerTamanio', h.tamanioRecursivo(), h.obtenerTamanio());
  comparar('tamanioRecursivo vs contar con recorrer', h.tamanioRecursivo(), contador);

  let total = 0;
  h.recorrer((a) => { total += a.costo; });
  comparar('costoTotalRecursivo vs suma con recorrer', h.costoTotalRecursivo(), total);

  for (const [nombre, condicion] of busquedas) {
    comparar(`buscarRecursivo vs buscar (${nombre})`, h.buscarRecursivo(condicion), h.buscar(condicion));
  }

  const alReves = capturar(() => h.imprimirAlReves());
  const esperado = h.aArreglo().map(formato).reverse();
  comparar('imprimirAlReves vs aArreglo invertido', alReves, esperado);
}

console.log(fallos === 0 ? '\nTodas las comparaciones coinciden.' : `\n${fallos} comparaciones no coinciden.`);
process.exitCode = fallos === 0 ? 0 : 1;