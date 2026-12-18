const ListaEnlazada = require('./estructuras/ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = new Map(); 
    }

    obtenerHistorial(nombre) {
        if (!this.historiales.has(nombre)) {
        this.historiales.set(nombre, new ListaEnlazada());
        }
        return this.historiales.get(nombre);
    }

    registrarAtencion(mascota, atencion) {
        const historial = this.obtenerHistorial(mascota);
        historial.agregarAlFinal(atencion);
    }
}

module.exports = RegistroClinico;