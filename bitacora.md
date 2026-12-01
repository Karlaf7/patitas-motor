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