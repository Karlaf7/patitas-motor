# Patitas Motor

Proyecto en JavaScript (Node.js) que maneja el historial clínico de mascotas, la sala de espera y la corrección de errores de una veterinaria. Todas las estructuras están implementadas desde cero con nodos enlazados, sin usar arreglos para guardar los datos.

Cada atención es un objeto con `fecha`, `motivo`, `veterinario` y `costo` (en la simulación: `motivo`, `tutor`, `urgente`, `horaInicio` y `horaFin`). Cada mascota tiene su propio historial.

## Cómo ejecutarlo

Requisito: tener [Node.js](https://nodejs.org) instalado.

Desde la carpeta raíz del proyecto:

```
node src/simulacion.js            # simulación de la mañana (08:00 - 12:00)
node src/reporte.js               # reporte de cada mascota
```

### Pruebas

```
node pruebas/nodos.js             # nodos enlazados a mano
node pruebas/lista.js             # seis casos de agregar al inicio y al final
node pruebas/borde.js             # casos borde de eliminar e insertar
node pruebas/cola.js              # cola de turnos
node pruebas/pila.js              # pila: orden LIFO y pila vacía
node pruebas/editor_historial.js  # deshacer y rehacer, con verificación del historial
node pruebas/secuencia_pilas.js   # estado de las dos pilas en cada paso
node pruebas/rendimiento.js       # Cola contra arreglo (push y shift)
```

## La simulación

`src/simulacion.js` simula una mañana de atención, minuto a minuto, de 08:00 a 12:00:

1. Las mascotas llegan a la sala de espera (`Recepcion`). Las urgencias se llaman antes que las consultas generales.
2. Cuando el consultorio queda libre, se llama a la siguiente mascota. Si la sala está vacía, muestra un mensaje y no falla.
3. Cada atención terminada se registra en el historial de la mascota a través del `Editor`.
4. Al final muestra el reporte de atención (orden, horas y espera de cada mascota), la espera promedio de urgencias y de generales, y el historial actualizado.
5. Después simula un error de la recepcionista: registra una atención en la mascota equivocada, lo detecta, lo corrige con `deshacer` y registra la atención en la mascota correcta.

## Estructuras

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| `Nodo` | Bloque base | Guarda un `dato` y la referencia `siguiente`. |
| `ListaEnlazada` | Secuencial | Historial clínico de cada mascota. |
| `RegistroClinico` | Secuencial (un `Map` de listas) | Un historial por mascota, con el nombre como clave. |
| `Cola` | FIFO | Turnos de la sala de espera. |
| `Recepcion` | FIFO con prioridad a urgencias | Dos colas: urgencias y generales. |
| `Pila` | LIFO | Pilas de deshacer y rehacer. |
| `Editor` | LIFO | Agregar y eliminar atenciones con deshacer y rehacer. |

La tabla completa con las complejidades está en `bitacora.md`.

### Métodos principales

- **`ListaEnlazada`** (`cabeza`, `cola`, `tamanio`): `agregarAlInicio` y `agregarAlFinal` son O(1). `recorrer`, `aArreglo`, `buscar`, `insertarDespuesDe` y `eliminar` son O(n). `estaVacia` y `obtenerTamanio` son O(1).
- **`Cola`**: `encolar`, `desencolar`, `verFrente`, `estaVacia` y `tamanio`, todas O(1).
- **`Recepcion`**: `registrarLlegada`, `llamarSiguiente` y `salaVacia`, todas O(1). `llamarSiguiente` devuelve `null` con un mensaje si no hay nadie esperando.
- **`Pila`**: `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio`, todas O(1). Está hecha con nodos para que apilar y desapilar sean O(1) reales.
- **`Editor`**: `agregar(mascota, atencion)`, `eliminar(mascota, condicion)`, `deshacer()` y `rehacer()`. Cada acción se guarda como un objeto que dice qué se hizo y cómo revertirlo. Al deshacer pasa a la pila de rehacer, y cualquier acción nueva vacía la pila de rehacer. `deshacer` y `rehacer` devuelven `false` si no hay nada que revertir.

## Archivos

```
src/
  Nodo.js
  ListaEnlazada.js
  RegistroClinico.js
  Cola.js
  Recepcion.js
  Pila.js
  Editor.js
  reporte.js
  simulacion.js
pruebas/
  nodos.js
  lista.js
  borde.js
  cola.js
  pila.js
  editor_historial.js
  secuencia_pilas.js
  rendimiento.js
bitacora.md
```