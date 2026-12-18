const Cola = require('./Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.urgente === true) {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  salaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }

  llamarSiguiente() {
    if (this.salaVacia()) {
      console.log('No hay mascotas esperando en la sala.');
      return null;
    }

    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }
}

module.exports = Recepcion;