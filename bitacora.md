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
