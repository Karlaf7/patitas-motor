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

----------------------------------------------------------------------------------------------------------------------------

## Tabla resumen: estructuras, operaciones y complejidad

n = nodos de la lista. c = categorías del catálogo. s = servicios del catálogo. h = profundidad del catálogo (niveles). La memoria es el espacio extra que usa la operación, sin contar los datos que ya existen.

| Estructura | Operación | Tiempo | Memoria extra | Nota |
|---|---|---|---|---|
| `Nodo` | crear un nodo | O(1) | O(1) | Guarda `dato` y `siguiente`. |
| `ListaEnlazada` | `agregarAlInicio` | O(1) | O(1) | Solo cambia `nuevo.siguiente` y `cabeza`. |
| | `agregarAlFinal` | O(1) | O(1) | `cola` apunta al último nodo, no hay que recorrer. |
| | `recorrer`, `aArreglo` | O(n) | O(1) / O(n) | `aArreglo` crea un arreglo con los n datos. |
| | `buscar` | O(n) | O(1) | Peor caso: está al final o no existe. |
| | `insertarDespuesDe` | O(n) | O(1) | Buscar es O(n); insertar es O(1). |
| | `eliminar` | O(n) | O(1) | Buscar y guardar el anterior es O(n); quitar es O(1). |
| | `estaVacia`, `obtenerTamanio` | O(1) | O(1) | Leen el campo `tamanio`. |
| | `tamanioRecursivo`, `costoTotalRecursivo`, `imprimirAlReves` | O(n) | O(n) | Una llamada apilada por nodo; con 100.000 nodos falla. |
| | `buscarRecursivo` | O(n) | O(n) | La pila llega hasta donde lo encuentra. |
| `RegistroClinico` | `obtenerHistorial`, `registrarAtencion` | O(1) promedio | O(1) | `Map` busca por clave; la atención se agrega al final de la lista. |
| `Cola` | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio` | O(1) | O(1) | Con `frente` y `final`. Con un arreglo, `shift` sería O(n). |
| `Recepcion` (dos `Cola`) | `registrarLlegada`, `llamarSiguiente`, `salaVacia` | O(1) | O(1) | Urgencias primero; FIFO dentro de cada cola. |
| `Pila` | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` | O(1) | O(1) | Hecha con nodos: O(1) real, no amortizado. |
| `Editor` (dos `Pila`) | `agregar` | O(1) | O(1) | Agrega al final y apila la acción. |
| | `eliminar` | O(n) | O(1) | Busca en la lista del historial. |
| | `deshacer` | O(n) | O(1) | Deshacer un agregar elimina de la lista (O(n)); deshacer un eliminar reinserta (O(1) si iba al inicio, O(n) en otro caso). |
| | `rehacer` | O(1) al agregar, O(n) al eliminar | O(1) | Igual que `agregar` y `eliminar`. |
| Catálogo (árbol de categorías) | `contarServicios`, `profundidad` | O(c) | O(h) | Una llamada por categoría; la pila llega hasta h. |
| | `listarCatalogo`, `sumarPrecios`, `precioPaquete` | O(c + s) | O(h) | Visita cada categoría y cada servicio. |
| | `buscarServicio`, `rutaDeServicio` | O(c + s) peor caso | O(h) | Se detienen al encontrar el servicio. |
| | `serviciosEnRango` | O(c + s) | O(h) + resultado | Además crea el arreglo con los servicios encontrados. |