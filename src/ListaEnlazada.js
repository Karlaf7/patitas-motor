const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
        this.cabeza = nuevo;
        this.cola = nuevo;
        } else {
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;
        }

        this.tamanio++;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.cabeza === null) {
        this.cabeza = nuevo;
        this.cola = nuevo;
        } else {
        this.cola.siguiente = nuevo;
        this.cola = nuevo;
        }

        this.tamanio++;
    }

        recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
        callback(actual.dato);
        actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];

        this.recorrer((dato) => {
        resultado.push(dato);
        });

        return resultado;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
    
        buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
        if (condicion(actual.dato)) {
            return actual.dato;
        }
        actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
        if (condicion(actual.dato)) {
            const nuevo = new Nodo(dato);
            nuevo.siguiente = actual.siguiente;
            actual.siguiente = nuevo;

            if (actual === this.cola) {
            this.cola = nuevo;
            }

            this.tamanio++;
            return true;
        }
        actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
        if (condicion(actual.dato)) {
            if (anterior === null) {
            this.cabeza = actual.siguiente;
            } else {
            anterior.siguiente = actual.siguiente;
            }

            if (actual === this.cola) {
            this.cola = anterior;
            }

            this.tamanio--;
            return actual.dato;
        }

        anterior = actual;
        actual = actual.siguiente;
        }

        return null;
    }

        // ---- Versiones recursivas (cada una usa una auxiliar que recibe un nodo) ----

    tamanioRecursivo() {
        return this._contarDesde(this.cabeza);
    }

    _contarDesde(nodo) {
        if (nodo === null) {
            return 0;                                  
        }
        return 1 + this._contarDesde(nodo.siguiente);   
    }

    costoTotalRecursivo() {
        return this._sumarCostoDesde(this.cabeza);
    }

    _sumarCostoDesde(nodo) {
        if (nodo === null) {
            return 0;                                  
        }
        return nodo.dato.costo + this._sumarCostoDesde(nodo.siguiente);
    }

    buscarRecursivo(condicion) {
        return this._buscarDesde(this.cabeza, condicion);
    }

    _buscarDesde(nodo, condicion) {
        if (nodo === null) {
            return null;                                
        }
        if (condicion(nodo.dato)) {
            return nodo.dato;                           
        }
        return this._buscarDesde(nodo.siguiente, condicion);
    }

    imprimirAlReves() {
        this._imprimirAlRevesDesde(this.cabeza);
    }

    _imprimirAlRevesDesde(nodo) {
        if (nodo === null) {
            return;                                     
        }
        this._imprimirAlRevesDesde(nodo.siguiente);    
        const a = nodo.dato;                           
        console.log(`${a.fecha} - ${a.motivo} - ${a.veterinario} - $${a.costo.toLocaleString('es-CO')}`);
    }
}




module.exports = ListaEnlazada;
