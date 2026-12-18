const {
  catalogo, contarServicios, listarCatalogo, profundidad,
  buscarServicio, rutaDeServicio, sumarPrecios, precioPaquete, serviciosEnRango,
} = require('../src/dominio/catalogo');

let fallos = 0;
function verificar(descripcion, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (!ok) fallos++;
  console.log(`  ${ok ? 'OK    ' : 'FALLA '} ${descripcion} = ${JSON.stringify(obtenido)}` +
    (ok ? '' : `  (esperado ${JSON.stringify(esperado)})`));
}

const vacunas = catalogo.subcategorias[2];                                  
const oftalmologia = catalogo.subcategorias[0].subcategorias[0].subcategorias[0]; 
const inexistente = { nombre: 'Peluquería', servicios: [], subcategorias: [] };

const casos = [
  { etiqueta: 'PRIMER NIVEL (Rabia)',                      servicio: 'Rabia',                  precio: 45000,  categoria: vacunas },
  { etiqueta: 'MÁS PROFUNDO (Examen de fondo de ojo)',     servicio: 'Examen de fondo de ojo', precio: 140000, categoria: oftalmologia },
  { etiqueta: 'NO EXISTE (Peluquería)',                    servicio: 'Peluquería',             precio: 999999, categoria: inexistente },
];

for (const c of casos) {
  console.log(`\n=== ${c.etiqueta} ===`);
  const existe = c.servicio !== 'Peluquería';

  console.log('buscarServicio');
  verificar('desde el catálogo', buscarServicio(catalogo, c.servicio),
    existe ? { nombre: c.servicio, precio: c.precio } : null);

  console.log('rutaDeServicio');
  const rutas = {
    'Rabia': ['Patitas', 'Vacunas', 'Rabia'],
    'Examen de fondo de ojo': ['Patitas', 'Consultas', 'Especializada', 'Oftalmología', 'Examen de fondo de ojo'],
    'Peluquería': null,
  };
  verificar('desde el catálogo', rutaDeServicio(catalogo, c.servicio), rutas[c.servicio]);

  console.log(`contarServicios (categoría: ${c.categoria.nombre})`);
  verificar('servicios', contarServicios(c.categoria), existe ? (c.categoria === vacunas ? 2 : 1) : 0);

  console.log(`profundidad (categoría: ${c.categoria.nombre})`);
  verificar('niveles', profundidad(c.categoria), 1);

  console.log(`precioPaquete (categoría: ${c.categoria.nombre})`);
  const paquetes = { Vacunas: 117000, 'Oftalmología': 126000, 'Peluquería': 0 };
  verificar('con 10 % de descuento', precioPaquete(c.categoria), paquetes[c.categoria.nombre]);

  console.log(`serviciosEnRango (${c.precio} a ${c.precio}, desde el catálogo)`);
  verificar('servicios', serviciosEnRango(catalogo, c.precio, c.precio).map((s) => s.nombre),
    existe ? [c.servicio] : []);

  console.log(`listarCatalogo (categoría: ${c.categoria.nombre})`);
  listarCatalogo(c.categoria);
}

console.log(fallos === 0 ? '\nTodas las verificaciones pasaron.' : `\n${fallos} verificaciones fallaron.`);
process.exitCode = fallos === 0 ? 0 : 1;