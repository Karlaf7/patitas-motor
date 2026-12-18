const Nodo = require('./estructuras/Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.frente === null) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this.cantidad++;
  }

  desencolar() {
    if (this.frente === null) {
      return null;
    }

    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;

    if (this.frente === null) {
      this.final = null;
    }

    this.cantidad--;
    return dato;
  }

  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;