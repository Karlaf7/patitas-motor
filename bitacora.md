cabeza
  │
  ▼
┌─────────────────────┐    ┌─────────────────────┐    ┌─────────────────────┐
│ dato:               │    │ dato:               │    │ dato:               │
│  02/02              │    │  15/03              │    │  20/05              │
│  Vacunación         │    │  Control de peso    │    │  Limpieza dental    │
│  Dra. Ríos          │    │  Dr. Gómez          │    │  Dra. Ríos          │
│  $85.000            │    │  $40.000            │    │  $150.000           │
├─────────────────────┤    ├─────────────────────┤    ├─────────────────────┤
│ siguiente ───────────────► siguiente ───────────────► siguiente: null     │
└─────────────────────┘    └─────────────────────┘    └─────────────────────┘
        nodo1                      nodo2                      nodo3

----------------------------------------------------------------------------------------------------------------------------

Al asignar null al siguiente del primer nodo:

Resultado:
02/02 - Vacunación - Dra. Ríos - $85000
Costo total: $85000

¿Qué pasa con el recorrido?
Cuando puse nodo1.siguiente = null, el programa solo mostró la primera atención (la vacunación) y se detuvo. El total dio $85.000 en vez de $275.000. Las otras dos atenciones no aparecieron.

¿Por qué pasa?
El programa empieza en el primer nodo y solo puede pasar al siguiente si el primero "apunta" a él. Al poner null, el primer nodo ya no apunta a nadie, así que el programa cree que ahí se acabó la lista y se detiene.
Los otros dos nodos siguen existiendo, pero como nadie los apunta desde el principio, el programa no tiene cómo llegar a ellos.

----------------------------------------------------------------------------------------------------------------------------

Qué referencias cambian al agregar al final y al inicio de una lista vacía, de una lista con un nodo y de una lista con varios nodos.

1.Lista vacía
ANTES:    cabeza ──► null

Agregar al inicio
nuevo.siguiente = cabeza   (null)
cabeza = nuevo

DESPUÉS:  cabeza ──► [X | null]

Agregar al final
No hay último nodo que recorrer (cabeza es null), 
así que el nuevo pasa a ser el primero:
cabeza = nuevo

DESPUÉS:  cabeza ──► [X | null]

Cambia solo cabeza. Es un caso especial: el resultado es igual al agregar en cualquier extremo.

----------------------------------------------------------------------------------------------------------------------------

2.Lista con un nodo
ANTES:    cabeza ──► [A | null]

Agregar al inicio
nuevo.siguiente = cabeza   (X apunta a A)
cabeza = nuevo

DESPUÉS:  cabeza ──► [X | ●]──► [A | null]

Cambian dos referencias: X.siguiente y cabeza.

Agregar al final
Recorrer hasta el último (A.siguiente es null)
A.siguiente = nuevo

DESPUÉS:  cabeza ──► [A | ●]──► [X | null]

Cambia una referencia: A.siguiente. cabeza no se mueve.

---------------------------------------------------------------------------------------------------------------------------

3.Lista con varios nodos
ANTES:    cabeza ──► [A | ●]──► [B | ●]──► [C | null]

Agregar al inicio
1.nuevo.siguiente = cabeza   (X apunta a A)
2.cabeza = nuevo

DESPUÉS:  cabeza ──► [X | ●]──► [A | ●]──► [B | ●]──► [C | null]

Cambian dos referencias: X.siguiente y cabeza. El orden importa: si haces primero cabeza = nuevo, pierdes la referencia a A y toda la lista queda inalcanzable (el mismo problema del enlace perdido).

Agregar al final
Recorrer con while hasta el último (el que tiene siguiente === null)
C.siguiente = nuevo

DESPUÉS:  cabeza ──► [A | ●]──► [B | ●]──► [C | ●]──► [X | null]

Cambia una referencia: C.siguiente. cabeza no se mueve.

----------------------------------------------------------------------------------------------------------------------------

Complejidad

Método	                Complejidad	       Por qué
agregarAlInicio(dato)	O(1)	           Solo cambia nuevo.siguiente y cabeza; no recorre la lista.
agregarAlFinal(dato)	O(1)	           cola ya apunta al último nodo, así que no hay que buscarlo.
recorrer(callback)	    O(n)	           Visita cada uno de los n nodos una vez (suponiendo que el callback es O(1)).
aArreglo()	            O(n)	           Usa recorrer y agrega cada dato al arreglo.
estaVacia()	            O(1)	           Solo compara tamanio con 0.
obtenerTamanio()	    O(1)	           Solo devuelve tamanio.

----------------------------------------------------------------------------------------------------------------------------

Eliminar la cabeza
ANTES:    cabeza ──► [A | ●]──► [B | ●]──► [C | null] ◄── cola
                      act

Cambia:   cabeza = act.siguiente   (cabeza pasa a B)

DESPUÉS:  cabeza ──► [B | ●]──► [C | null] ◄── cola
          (A queda suelto, ya nadie lo apunta)

Cambia solo cabeza. Si la lista tenía un solo nodo, cabeza y cola quedan en null.

----------------------------------------------------------------------------------------------------------------------------

Eliminar un nodo intermedio
ANTES:    cabeza ──► [A | ●]──► [B | ●]──► [C | null] ◄── cola
                       ant        act

Cambia:   ant.siguiente = act.siguiente   (A salta a C)

DESPUÉS:  cabeza ──► [A | ●]──────────────► [C | null] ◄── cola
                      (B queda suelto)

Cambia solo A.siguiente. cabeza y cola no se mueven.

----------------------------------------------------------------------------------------------------------------------------

Eliminar la cola
ANTES:    cabeza ──► [A | ●]──► [B | ●]──► [C | null] ◄── cola
                                  ant        act

Cambia:   ant.siguiente = act.siguiente   (B.siguiente = null)
          cola = ant                      (cola pasa a B)

DESPUÉS:  cabeza ──► [A | ●]──► [B | null] ◄── cola
                                (C queda suelto)

Cambian B.siguiente y cola. En los tres casos, además, tamanio baja en 1.

---------------------------------------------------------------------------------------------------------------------------

Complejidad de cada operación:

Método	                         Complejidad	Por qué
agregarAlInicio(dato)	            O(1)	    Solo cambia nuevo.siguiente y cabeza; no recorre.
agregarAlFinal(dato)	            O(1)	    cola ya apunta al último nodo, así que no hay que buscarlo.
recorrer(callback)	                O(n)	    Visita cada uno de los n nodos una vez (si el callback es O(1)).
aArreglo()	                        O(n)	    Usa recorrer y agrega cada dato al arreglo.
buscar(condicion)	                O(n)	    En el peor caso el dato está al final o no existe.
insertarDespuesDe(condicion, dato)	O(n)	    Hay que buscar el nodo; la inserción en sí es O(1).
eliminar(condicion)	                O(n)	    Hay que buscar el nodo y guardar el anterior; quitarlo es O(1).
estaVacia()	                        O(1)	    Solo compara tamanio con 0.
obtenerTamanio()	                O(1)	    Solo devuelve tamanio.

----------------------------------------------------------------------------------------------------------------------------

Por qué eliminar la cola requiere recorrer la lista

Para quitar el último nodo, el penúltimo tiene que quedar apuntando a null, y cola tiene que pasar a ser ese penúltimo.
El problema es que cada nodo solo sabe cuál es el que sigue, no el que viene antes. Entonces, desde el último nodo no se puede "retroceder" para encontrar al penúltimo. Hay que empezar desde cabeza y avanzar nodo por nodo hasta llegar a él. Eso es recorrer casi toda la lista, o sea O(n).
Tener cola ayuda a llegar rápido al final (por eso agregar al final es O(1)), pero no ayuda a ir hacia atrás.

Comparación: eliminar la cabeza es O(1), porque solo se hace cabeza = cabeza.siguiente y no hace falta ningún nodo anterior.

----------------------------------------------------------------------------------------------------------------------------

Comparación entre ListaEnlazada y arreglo

Operación	                    ListaEnlazada	Arreglo   Por qué
Agregar al final	            O(1)	        O(1)*	  La lista usa cola; el arreglo usa push.
Agregar al inicio	            O(1)	        O(n)	  La lista solo cambia cabeza; el arreglo debe correr todos los elementos una posición.
Acceder a la atención número k	O(n)	        O(1)	  El arreglo va directo al índice; la lista debe avanzar k nodos desde cabeza.
Buscar	                        O(n)	        O(n)	  En ambos hay que revisar elemento por elemento en el peor caso.
Eliminar la primera	            O(1)	        O(n)	  La lista hace cabeza = cabeza.siguiente; el arreglo con shift debe correr todos los elementos una posición.

---------------------------------------------------------------------------------------------------------------------------

*O(1) amortizado: casi siempre es constante, pero de vez en cuando el arreglo debe crecer y copiarse.

Explicación breve
La lista gana cuando se agrega o se quita en los extremos (sobre todo al inicio), porque solo cambia referencias y no mueve datos.
El arreglo gana al acceder por posición, porque calcula directamente dónde está el elemento. En la lista no hay forma de saltar al nodo k sin recorrer los anteriores.
Buscar es igual en ambos: O(n).

Nota sobre "eliminar la primera"
Quitar el primer nodo es O(1). Pero tu método eliminar(condicion) es O(n) porque primero tiene que buscar el nodo que cumple la condición. Solo sería O(1) si se escribiera un método que siempre quite la cabeza, sin condición.

----------------------------------------------------------------------------------------------------------------------------

Después de encolar a Lola, Toby y Mía

frente                                   final
  │                                        │
  ▼                                        ▼
┌────────────┐    ┌────────────┐    ┌────────────┐
│ Lola       │    │ Toby       │    │ Mía        │
│ siguiente ─────► siguiente ─────► │ siguiente: │
│            │    │            │    │    null    │
└────────────┘    └────────────┘    └────────────┘

tamanio = 3


Después de desencolar una vez (sale Lola)

Cambia:  frente = frente.siguiente   (frente pasa a Toby)
         tamanio--

frente                    final
  │                         │
  ▼                         ▼
┌────────────┐    ┌────────────┐
│ Toby       │    │ Mía        │
│ siguiente ─────► │ siguiente: │
│            │    │    null    │
└────────────┘    └────────────┘

tamanio: 2

Lola queda suelta: ya nadie la apunta.

----------------------------------------------------------------------------------------------------------------------------

Comparación de Cola con un arreglo (push y shift)
Qué se hizo: se encolaron y desencolaron 100.000 turnos con dos implementaciones: la clase Cola (lista enlazada con frente y final) y un arreglo usando push para encolar y shift para desencolar. Se midió el tiempo de cada operación con console.time.

Resultados
Operación	Cola (lista enlazada)	Arreglo	Complejidad
Encolar 100.000 turnos	103 ms	52 ms (push)	O(1) en ambos
Desencolar 100.000 turnos	4,5 ms	20,2 s (shift)	O(1) en la Cola, O(n) en el arreglo

Análisis
Encolar: los dos son rápidos y de complejidad O(1). push salió un poco más rápido porque la Cola debe crear un Nodo por cada turno.
Desencolar: la Cola solo hace frente = frente.siguiente, sin mover otros elementos. En cambio, shift corre todos los elementos restantes una posición hacia adelante, y eso se repite en cada desencolada. Por eso tardó unos 20 segundos, cerca de 4.500 veces más que la Cola.

----------------------------------------------------------------------------------------------------------------------------

Complejidad

Operación	                    Cola	Arreglo
encolar	                        O(1)	O(1)
desencolar	                    O(1)	O(n)
verFrente, estaVacia, tamanio	O(1)	O(1)
Diferencia

Solo cambia desencolar. En la Cola basta con hacer frente = frente.siguiente, sin mover nada. En el arreglo, shift tiene que correr todos los elementos una posición hacia adelante, así que mientras más turnos haya, más lento es.

----------------------------------------------------------------------------------------------------------------------------

Cálculo a mano

Cada atención dura 15 minutos. Regla: cuando el consultorio queda libre, se atiende a quien ya llegó, primero las urgencias y luego las generales.

Hora	Qué pasa	                                           Esperando	    Se atiende
08:00	Llega Lola.El consultorio está libre.	               Lola	            Lola 08:00-08:15
08:15	Llega Toby. Lola termina y el consultorio queda libre. Toby (general)	Toby 08:15-08:30
08:30	Llega Mía. Toby termina.	                           Mía (urgencia)	Mía 08:30-08:45
08:45	Llega Rocky. Mía termina.	                           Rocky (general)	Rocky 08:45-09:00
09:00	Llega Nala. Rocky termina.	                           Nala (urgencia)	Nala 09:00-09:15

----------------------------------------------------------------------------------------------------------------------------

Comparación

Mascota	 Hora de atención (manual)	Hora de atención (programa)	 Espera (manual)	Espera (programa)
Lola	 08:00	                    08:00	                     0 min	            0 min
Toby	 08:15	                    08:15	                     0 min	            0 min
Mía	     08:30	                    08:30	                     0 min	            0 min
Rocky	 08:45	                    08:45	                     0 min	            0 min
Nala	 09:00	                    09:00	                     0 min	            0 min

Conclusión: el resultado de la simulación coincide con el cálculo manual en el orden de atención, la hora de atención de cada mascota y los tiempos de espera. No se encontraron discrepancias.

----------------------------------------------------------------------------------------------------------------------------

Estado de las pilas después de cada paso

En cada pila el tope está a la izquierda.

Paso	        Historial	 Pila de deshacer	                Pila de rehacer
1.agregar A	    A	         agregar A	                        (vacía)
2.agregar B	    A, B	     agregar B, agregar A	            (vacía)
3.eliminar A	B	         eliminar A, agregar B, agregar A	(vacía)
4.deshacer	    A, B	     agregar B, agregar A	            eliminar A
5.deshacer	    A	         agregar A	                        agregar B, eliminar A
6.rehacer	    A, B	     agregar B, agregar A	            eliminar A
7.agregar C	    A, B, C	     agregar C, agregar B, agregar A	(vacía)
8.rehacer	    A, B, C	     agregar C, agregar B, agregar A	(vacía)

----------------------------------------------------------------------------------------------------------------------------

Estructura	Principio	Uso en Patitas	Complejidad de las operaciones principales
Nodo	Bloque base (no tiene principio)	Es la pieza con la que se construyen las demás estructuras: guarda un dato y la referencia siguiente.	Crear un nodo: O(1).
ListaEnlazada	Secuencial	Historial clínico de cada mascota: las atenciones en orden cronológico.	agregarAlInicio, agregarAlFinal: O(1). recorrer, aArreglo, buscar: O(n). insertarDespuesDe, eliminar: O(n). estaVacia, obtenerTamanio: O(1).
RegistroClinico	Secuencial (un Map de listas)	Guarda un historial por mascota, con el nombre como clave.	obtenerHistorial, registrarAtencion: O(1) en promedio, porque Map busca por clave y la atención se agrega al final de la lista.
Cola	FIFO (primero en entrar, primero en salir)	Turnos de la sala de espera: se atiende en el orden en que llegaron.	encolar, desencolar, verFrente, estaVacia, tamanio: O(1).
Recepcion (dos Cola)	FIFO dentro de cada cola, con prioridad a urgencias	Separa urgencias y consultas generales; llama primero a las urgencias.	registrarLlegada, llamarSiguiente, salaVacia: O(1).
Pila	LIFO (último en entrar, primero en salir)	Pilas de deshacer y rehacer del editor.	apilar, desapilar, verTope, estaVacia, tamanio: O(1).
Editor (dos Pila)	LIFO	Agregar y eliminar atenciones con la opción de deshacer y rehacer.	agregar: O(1). eliminar, deshacer: O(n), porque buscan en la lista. rehacer: O(1) al agregar y O(n) al eliminar.

----------------------------------------------------------------------------------------------------------------------------

Decisión: la construí con nodos.

Costo constante real. apilar y desapilar solo cambian la referencia tope, así que son O(1) siempre. Con un arreglo, push y pop son O(1) amortizado, porque de vez en cuando el arreglo crece y se copia.
Coherencia. Usa el mismo Nodo que ListaEnlazada y Cola, igual que el resto del motor.
Costo de la decisión. Cada elemento ocupa un objeto Nodo extra y no hay acceso por índice. A una pila eso no le afecta, porque solo mira el tope.

----------------------------------------------------------------------------------------------------------------------------


1.agregar A
  historial:  A
  deshacer:   agregar A
  rehacer:    (vacía)
2.agregar B
  historial:  A, B
  deshacer:   agregar B, agregar A
  rehacer:    (vacía)
3.eliminar A
  historial:  B
  deshacer:   eliminar A, agregar B, agregar A
  rehacer:    (vacía)
4.deshacer
  historial:  A, B
  deshacer:   agregar B, agregar A
  rehacer:    eliminar A
5.deshacer
  historial:  A
  deshacer:   agregar A
  rehacer:    agregar B, eliminar A
6.rehacer
  historial:  A, B
  deshacer:   agregar B, agregar A
  rehacer:    eliminar A
7.agregar C
  historial:  A, B, C
  deshacer:   agregar C, agregar B, agregar A
  rehacer:    (vacía)
8.rehacer
  historial:  A, B, C
  deshacer:   agregar C, agregar B, agregar A
  rehacer:    (vacía)

----------------------------------------------------------------------------------------------------------------------------

Reto del catálogo: caso base, reducción y combinación

contarServicios(categoria)
Caso base:    la categoría no tiene subcategorías. Devuelve categoria.servicios.length.
Reducción:    llamar a contarServicios(sub) con cada subcategoría, que es una categoría un nivel más abajo.
Combinación:  servicios propios + la suma de lo que devuelve cada subcategoría.

listarCatalogo(categoria, nivel)
Caso base:    la categoría no tiene subcategorías. Imprime su nombre y sus servicios con precio, y termina.
Reducción:    llamar a listarCatalogo(sub, nivel + 1) con cada subcategoría.
Combinación:  no devuelve nada; el orden de lo que imprime hace la combinación: primero el nombre de la categoría,
              luego sus servicios (con un nivel más de sangría) y al final las subcategorías.

profundidad(categoria)
Caso base:    la categoría no tiene subcategorías. Devuelve 1.
Reducción:    llamar a profundidad(sub) con cada subcategoría.
Combinación:  1 + el máximo de las profundidades de las subcategorías (el máximo y no la suma,
              porque los niveles se apilan hacia abajo, no hacia los lados).

----------------------------------------------------------------------------------------------------------------------------

Traza paso a paso (la sangría indica la profundidad de la pila):

contarServicios(Cirugías)
  subcategorias.length = 2 → no es caso base
  total = servicios propios = 0
  │
  ├─ sub = Esterilización
  │    contarServicios(Esterilización)
  │      subcategorias.length = 0 → CASO BASE
  │      devuelve servicios.length = 2
  │    total = 0 + 2 = 2
  │
  ├─ sub = Limpieza dental
  │    contarServicios(Limpieza dental)
  │      subcategorias.length = 0 → CASO BASE
  │      devuelve servicios.length = 1
  │    total = 2 + 1 = 3
  │
  └─ el for termina → devuelve 3

Estado de la pila de llamadas en cada momento

La parte de arriba de la pila es la llamada que se está ejecutando.

Paso	Pila (de abajo hacia arriba)	Qué pasa
1	Cirugías	Entra. total = 0.
2	Cirugías → Esterilización	Primera llamada recursiva. Es el caso base y devuelve 2.
3	Cirugías	Esterilización sale de la pila. total = 0 + 2 = 2.
4	Cirugías → Limpieza dental	Segunda llamada recursiva. Es el caso base y devuelve 1.
5	Cirugías	Limpieza dental sale de la pila. total = 2 + 1 = 3.
6	(vacía)	Cirugías devuelve 3.

La pila llega como máximo a 2 llamadas a la vez, porque Cirugías solo tiene un nivel de subcategorías debajo. Si las subcategorías tuvieran más niveles, la pila crecería hasta la profundidad del árbol, que es lo que calcula profundidad. Las dos hijas se resuelven una después de la otra y nunca están en la pila al mismo tiempo.

El resultado, 3, coincide con lo que dio la prueba antes: Cirugías: 3.

----------------------------------------------------------------------------------------------------------------------------

Error común: aplicar el descuento en cada llamada recursiva

Qué pasa. Si el 10 % se aplica en cada llamada recursiva, el descuento se repite por cada nivel de anidación en vez de aplicarse una sola vez sobre el total.

Ejemplo. El Examen de fondo de ojo ($140.000) está dentro de 4 categorías anidadas. Aplicando 0,9 en cada nivel: 126.000 → 113.400 → 102.060 → 91.854. Lo correcto es 140.000 × 0,9 = 126.000.

Por qué es incorrecto. El descuento se compone (0,9⁴ = 0,6561): el cliente recibiría cerca de 34,4 % de descuento en lugar del 10 % pedido.

Por qué las pruebas no lo detectan. Vacunas y Oftalmología no tienen subcategorías, así que no hay recursión que acumule el descuento.

----------------------------------------------------------------------------------------------------------------------------

imprimirAlReves()

Caso base:    nodo === null. Termina sin imprimir.
Reducción:    llamar a _imprimirAlRevesDesde(nodo.siguiente).
Combinación:  imprimir nodo.dato después de que la llamada recursiva regresa.

Por qué la pila de llamadas hace el trabajo
La lista solo se recorre hacia adelante: cada nodo conoce al siguiente, no al anterior.
Cada llamada recursiva queda pausada en la pila de llamadas, con su nodo guardado, hasta que
termina la siguiente. Los nodos entran en el orden de la lista (A, B, C) y salen al revés
(C, B, A), porque la pila es LIFO. Al regresar, cada llamada ejecuta el console.log, y por eso
imprime de la más reciente a la más antigua sin arreglos ni pilas propias.

Traza con A (02/02) → B (15/03) → C (20/05)

Paso   Pila (de abajo hacia arriba)   Qué pasa
1      A                              Llama a B. No imprime.
2      A → B                          Llama a C. No imprime.
3      A → B → C                      Llama a null. No imprime.
4      A → B → C → null               Caso base. Regresa.
5      A → B → C                      Imprime 20/05.
6      A → B                          Imprime 15/03.
7      A                              Imprime 02/02.

Si el console.log estuviera antes de la llamada recursiva, imprimiría en el orden normal (A, B, C).

Complejidad: tiempo O(n) y espacio O(n), por la pila de llamadas.

----------------------------------------------------------------------------------------------------------------------------

Experimento: tamanioRecursivo() con 100.000 atenciones

Qué se hizo (pruebas/desbordamiento.js): se generó una ListaEnlazada con 100.000 atenciones y se llamó a tamanioRecursivo(). Después se contó con obtenerTamanio() y con recorrer() sobre la misma lista, y se buscó con búsqueda binaria hasta cuántos nodos aguanta la recursión.

| Prueba | Resultado |
|---|---|
| tamanioRecursivo() con 100.000 atenciones | Falla: RangeError: Maximum call stack size exceeded |
| obtenerTamanio() con la misma lista | 100000 |
| contar con recorrer() con la misma lista | 100000 |
| Límite de tamanioRecursivo() | Funciona con unos 9.500 a 10.300 nodos; con uno más falla (el valor exacto cambia un poco entre ejecuciones) |

Qué pasó: _contarDesde(nodo) devuelve 1 + _contarDesde(nodo.siguiente), así que no puede terminar ninguna llamada hasta llegar al final. Con n nodos hay n + 1 llamadas esperando a la vez (una por nodo y la del caso base con null), y cada una ocupa un marco en la pila de llamadas. Con 100.000 nodos se necesitarían unas 100.000 llamadas apiladas y la pila se acabó antes de llegar al caso base. No se devolvió ningún resultado parcial.

Relación con la memoria O(n):
- La pila de llamadas crece una posición por cada nodo: la memoria extra que usa tamanioRecursivo() es O(n), proporcional al tamaño de la lista.
- Esa pila tiene un tamaño fijo. En Node.js es de unos 984 KB por defecto, y con unos 10.000 marcos alcanzados se llena, o sea que cada marco ocupa cerca de 100 bytes. Para 100.000 nodos haría falta cerca de 10 veces más (unos 10 MB).
- Las versiones iterativas (obtenerTamanio() y recorrer()) solo usan una variable y un puntero, es decir memoria O(1), y por eso no tienen ese límite. Con la misma lista funcionaron sin problema.
- El tiempo es O(n) en ambas versiones. La diferencia no está en cuánto tardan, sino en cuánta memoria de pila necesitan.

--------------------------------------------------------------------------------------------------------------------------

----------------------------------------------------------------------------------------------------------------------------

Comparación iterativa y recursiva: tiempo y memoria de cada operación

n = nodos de la lista. c = categorías del catálogo. s = servicios del catálogo. h = profundidad del catálogo (niveles). Memoria = espacio extra que usa la operación, sin contar los datos que ya existen.

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño de la lista | O(n) con recorrer. O(1) con obtenerTamanio, que lee el campo tamanio. | O(1) | O(n) con tamanioRecursivo | O(n): una llamada apilada por nodo |
| Costo total | O(n) con recorrer | O(1): un acumulador | O(n) con costoTotalRecursivo | O(n) |
| Buscar con condición | O(n) en el peor caso; O(1) si está primero (buscar) | O(1) | O(n) en el peor caso; O(1) si está primero (buscarRecursivo) | O(n) en el peor caso: la pila llega hasta la posición donde lo encuentra |
| Imprimir al revés | O(n) con un arreglo o una pila explícita. O(n²) sin ninguna estructura extra, repitiendo el recorrido hasta cada posición. (No implementadas.) | O(n) con arreglo o pila. O(1) sin estructura extra. | O(n) con imprimirAlReves | O(n): la pila de llamadas guarda el orden |
| contarServicios(categoria) | O(c) con una pila explícita de categorías pendientes (no implementada) | O(c) en el peor caso: la pila guarda los hermanos pendientes | O(c) | O(h): una llamada por nivel |
| listarCatalogo(categoria, nivel) | O(c + s) con una pila explícita que guarda también el nivel (no implementada) | O(c) en el peor caso | O(c + s): visita cada categoría y cada servicio | O(h) |
| profundidad(categoria) | O(c) con una pila explícita que guarda el nivel de cada categoría (no implementada) | O(c) en el peor caso | O(c) | O(h) |

Qué muestra la tabla:
- En el tiempo no hay diferencia: recursiva e iterativa recorren lo mismo, así que tienen el mismo orden.
- La diferencia está en la memoria. En una lista, la recursión apila una llamada por nodo (O(n)), mientras que el recorrido iterativo usa O(1). Por eso con 100.000 nodos tamanioRecursivo falló y los iterativos no.
- En el catálogo ocurre lo contrario: la recursión usa solo O(h) de memoria, y h es el número de niveles (4 o 5 en este catálogo), no el número de servicios. Aquí la recursión es segura y es la forma más natural, porque el árbol ya tiene forma recursiva. Para hacerlo iterativo habría que escribir una pila explícita, con más código y sin ahorrar tiempo.
- Imprimir al revés es el caso donde la recursión se justifica: la lista no puede retroceder, y sin recursión hace falta un arreglo, una pila o repetir recorridos (O(n²)). La pila de llamadas lo resuelve sin código extra, pagando O(n) de memoria.

----------------------------------------------------------------------------------------------------------------------------

----------------------------------------------------------------------------------------------------------------------------

RESUMEN FINAL: qué construí en cada MiniReto y qué estructura elegí

MiniReto 1: Historial clínico (Nodo, ListaEnlazada, RegistroClinico)

Qué construí. Armé nodos a mano (dato y siguiente) y con ellos una ListaEnlazada con cabeza, cola y tamanio. Le hice agregar al inicio y al final, recorrer, buscar, insertar después de y eliminar, y probé los casos borde (lista vacía, un nodo, varios nodos, eliminar cabeza, cola e intermedio). Encima puse RegistroClinico, que guarda una lista por mascota.

Estructura elegida: lista enlazada con cabeza y cola, y un Map de listas para tener un historial por mascota.
Por qué.
- Un historial casi siempre crece por el final y se lee en orden cronológico. Con el puntero cola, agregarAlFinal es O(1) y no hay que recorrer.
- No necesito saltar a la atención número k, que es lo único donde el arreglo gana (O(1) contra O(n)). En cambio la lista gana al agregar o quitar al inicio (O(1) contra O(n)).
- El Map encuentra el historial de una mascota por su nombre en O(1) en promedio, sin recorrer una lista de mascotas.
Costo de la decisión: buscar, insertar y eliminar siguen siendo O(n), y eliminar la cola también, porque cada nodo solo conoce al siguiente y no al anterior.

MiniReto 2: Turnos de la sala de espera (Cola)

Qué construí. Una Cola con nodos, frente y final, con encolar, desencolar, verFrente, estaVacia y tamanio. La comparé con un arreglo usando 100.000 turnos.

Estructura elegida: Cola (FIFO).
Por qué.
- En la sala de espera se atiende en el orden en que se llega: el primero en entrar es el primero en salir.
- Medí que desencolar 100.000 turnos tardó 4,5 ms en la Cola y 20,2 s con shift en un arreglo, porque shift corre todos los elementos en cada llamada. Encolar fue parecido (103 ms contra 52 ms), así que el costo de crear un Nodo por turno se paga de sobra.
Costo de la decisión: no hay acceso por posición, pero una cola solo mira el frente.

MiniReto 3: Simulación de la mañana, 08:00 a 12:00 (Recepcion)

Qué construí. Una Recepcion con dos colas, una de urgencias y una de consultas generales. La simulación avanza minuto a minuto: llegan las mascotas, cuando el consultorio queda libre se llama a la siguiente, y cada atención terminada se registra en el historial. Al final muestra el orden de atención, las esperas y el promedio de espera de urgencias y de generales. Comparé el resultado con un cálculo a mano y coincidió en el orden, las horas de atención y las esperas.

Estructura elegida: dos Cola dentro de Recepcion (urgencias y generales).
Por qué.
- Cada tipo de turno es FIFO entre sí, y las urgencias pasan primero. Con dos colas, llamarSiguiente solo revisa si la de urgencias tiene a alguien y es O(1).
- Una sola lista ordenada por prioridad obligaría a buscar dónde insertar cada llegada, que es O(n).
- Para guardar el orden en que se atendió usé una ListaEnlazada, porque solo se agrega al final y después se recorre una vez para el reporte.
Costo de la decisión: solo sirve para dos niveles de prioridad. Con más niveles habría que cambiar el diseño.

MiniReto 4: Deshacer y rehacer (Pila, Editor)

Qué construí. Una Pila con nodos y un Editor con dos pilas, una para deshacer y otra para rehacer. Cada acción se guarda como un objeto que dice qué se hizo, sobre qué mascota y, si fue una eliminación, qué atención estaba antes para devolverla a su lugar. Una acción nueva vacía la pila de rehacer. En la simulación lo usé para corregir el error de la recepcionista: se registra una atención en la mascota equivocada, se deshace y se registra en la correcta.

Estructura elegida: dos Pila (LIFO).
Por qué.
- Lo último que se hizo es lo primero que hay que deshacer, que es el comportamiento LIFO. Al deshacer, la acción pasa a la pila de rehacer, y al rehacer vuelve a la de deshacer.
- La hice con nodos para que apilar y desapilar sean O(1) reales y para usar el mismo Nodo que el resto del motor. Con un arreglo serían O(1) amortizado.
Costo de la decisión: la pila es O(1), pero deshacer y rehacer a veces son O(n), porque tienen que buscar en la lista del historial. Ese costo viene de la lista, no de la pila.

MiniReto 5: Catálogo de servicios (árbol de categorías y recursión)

Qué construí. Un catálogo de categorías con subcategorías de cualquier profundidad, y funciones recursivas para contar servicios (10), calcular la profundidad (4), listar con sangría, buscar un servicio, dar la ruta hasta un servicio, sumar precios, calcular el precio de un paquete con 10 % de descuento y filtrar servicios por rango de precio. Para cada una definí el caso base, la reducción y la combinación, y tracé a mano la pila de llamadas de contarServicios(Cirugías).

Estructura elegida: categorías anidadas (un árbol) recorridas con recursión.
Por qué.
- Cada categoría contiene otras categorías del mismo tipo, así que el problema ya tiene forma recursiva y el código queda corto y natural.
- La recursión usa memoria O(h), y h son los niveles (4 en este catálogo), no la cantidad de servicios. Es segura aquí.
- Hacerlo iterativo exigiría una pila explícita, con más código y sin ahorrar tiempo.
- En precioPaquete apliqué el descuento una sola vez sobre el total. Aplicarlo en cada llamada recursiva lo compondría (0,9⁴ = 0,6561, cerca de 34 % de descuento).

MiniReto 6: Recursión sobre la lista y comparación con la versión iterativa

Qué construí. Versiones recursivas de tamaño, costo total, búsqueda e imprimirAlReves en ListaEnlazada, y un experimento (pruebas/desbordamiento.js) con 100.000 atenciones. Después armé la tabla de tiempo y memoria de cada operación, iterativa contra recursiva.

Estructura elegida: la pila de llamadas, solo para imprimirAlReves. Para el resto de operaciones de la lista, recorrido iterativo.
Por qué.
- La lista solo avanza, no retrocede. imprimirAlReves necesita ir al revés, y la pila de llamadas (LIFO) lo hace sola: los nodos entran como A, B, C y salen como C, B, A. Sin recursión haría falta un arreglo, una pila propia o repetir recorridos en O(n²).
- Para tamanioRecursivo no sirve: con 100.000 nodos falló con RangeError, porque cada nodo deja una llamada pendiente (memoria O(n)) y la pila de Node.js aguantó cerca de 10.000. Las versiones iterativas dieron 100000 sin problema con memoria O(1).
- El tiempo es O(n) en las dos versiones. Lo que cambia es la memoria.

Regla que me llevo: la recursión es buena cuando la profundidad depende de la forma de los datos y es pequeña (el catálogo, h = 4), y es peligrosa cuando depende de la cantidad de datos (la lista, n). En ese caso conviene un recorrido iterativo.

----------------------------------------------------------------------------------------------------------------------------

Resumen: problema, estructura y por qué

Problema                                     Estructura                      Por qué
Historial de cada mascota                    ListaEnlazada (con cola)        Crece por el final y se lee en orden; agregarAlFinal es O(1).
Un historial por mascota                     Map de ListaEnlazada            Encuentra la lista por nombre en O(1) en promedio.
Turnos de la sala de espera                  Cola                            FIFO; desencolar es O(1) (el arreglo con shift es O(n)).
Urgencias antes que consultas generales      Dos Cola en Recepcion           Cada tipo es FIFO y llamarSiguiente es O(1).
Deshacer y rehacer                           Dos Pila en Editor              Lo último que se hizo es lo primero que se deshace (LIFO).
Catálogo con subcategorías                   Árbol de categorías + recursión Forma recursiva y memoria O(h) con h pequeño.
Imprimir el historial al revés               Recursión (pila de llamadas)    La lista no retrocede; la pila de llamadas invierte el orden.
Tamaño, costo total y búsqueda en la lista   Recorrido iterativo             Memoria O(1); la recursión falla con listas grandes.