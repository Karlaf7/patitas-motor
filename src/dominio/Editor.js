const RegistroClinico = require('./RegistroClinico');
const Pila = require('../estructuras/Pila');

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.paraDeshacer = new Pila();
    this.paraRehacer = new Pila();
  }

  // Agrega la atención al final del historial de la mascota
  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.paraDeshacer.apilar({ tipo: 'agregar', mascota, atencion });
    this.paraRehacer = new Pila(); // una acción nueva borra el "rehacer"
  }

  // Elimina la primera atención que cumpla la condición; devuelve la atención o null
  eliminar(mascota, condicion) {
    if (!this.registro.historiales.has(mascota)) {
      return null;
    }
    const historial = this.registro.obtenerHistorial(mascota);

    // Se guarda la atención anterior para poder devolverla a su lugar al deshacer
    let anterior = null;
    let previa = null;
    let encontrada = false;
    historial.recorrer((a) => {
      if (!encontrada) {
        if (condicion(a)) {
          anterior = previa;
          encontrada = true;
        } else {
          previa = a;
        }
      }
    });

    const atencion = historial.eliminar(condicion);
    if (atencion === null) {
      return null;
    }

    this.paraDeshacer.apilar({ tipo: 'eliminar', mascota, atencion, anterior });
    this.paraRehacer = new Pila();
    return atencion;
  }

  // Revierte la última acción; devuelve false si no hay nada que deshacer
  deshacer() {
    const accion = this.paraDeshacer.desapilar();
    if (accion === null) {
      return false;
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === 'agregar') {
      historial.eliminar((a) => a === accion.atencion);
    } else if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe((a) => a === accion.anterior, accion.atencion);
    }

    this.paraRehacer.apilar(accion);
    return true;
  }

  // Vuelve a aplicar la última acción deshecha; devuelve false si no hay nada que rehacer
  rehacer() {
    const accion = this.paraRehacer.desapilar();
    if (accion === null) {
      return false;
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);

    if (accion.tipo === 'agregar') {
      historial.agregarAlFinal(accion.atencion);
    } else {
      historial.eliminar((a) => a === accion.atencion);
    }

    this.paraDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;