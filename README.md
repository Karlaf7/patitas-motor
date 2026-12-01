Patitas Motor

Proyecto en JavaScript (Node.js) que guarda el historial clínico de mascotas usando una lista simplemente enlazada implementada desde cero, sin usar arreglos para almacenar las atenciones.

Cada atención es un objeto con `fecha`, `motivo`, `veterinario` y `costo`. Cada mascota tiene su propio historial, y el reporte muestra sus atenciones, su número de atenciones, su costo total y su última vacunación.

Cómo ejecutarlo

Requisito: tener [Node.js](https://nodejs.org) instalado.

Desde la carpeta raíz del proyecto:

node src/reporte.js        # reporte de cada mascota
node pruebas/nodos.js      # nodos enlazados a mano
node pruebas/lista.js      # seis casos de agregar al inicio y al final
node pruebas/borde.js      # casos borde de eliminar e insertar

Estructuras

- **`Nodo`** (`src/Nodo.js`): guarda un `dato` y una referencia `siguiente`.
- **`ListaEnlazada`** (`src/ListaEnlazada.js`): lista con `cabeza`, `cola` y `tamanio`. Métodos:
  - `agregarAlInicio(dato)` y `agregarAlFinal(dato)`: O(1).
  - `recorrer(callback)` y `aArreglo()`: O(n).
  - `buscar(condicion)`, `insertarDespuesDe(condicion, dato)` y `eliminar(condicion)`: O(n).
  - `estaVacia()` y `obtenerTamanio()`: O(1).
- **`RegistroClinico`** (`src/RegistroClinico.js`): usa un `Map` con el nombre de la mascota como clave y una `ListaEnlazada` como valor. Métodos: `obtenerHistorial(nombre)` y `registrarAtencion(mascota, atencion)`.

Archivos

src/
  Nodo.js
  ListaEnlazada.js
  RegistroClinico.js
  reporte.js
pruebas/
  nodos.js
  lista.js
  borde.js
