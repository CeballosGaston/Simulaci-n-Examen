"use strict";

class Tabla {
  constructor(id, longitud, precioHora, estado, totalHoras) {
    this._id = id;
    this._longitud = longitud;
    this._precioHora = precioHora;
    this._estado = estado;
    this._totalHoras = totalHoras;
  }

  get id() {
    return this._id;
  }
  get longitud() {
    return this._longitud;
  }
  get precioHora() {
    return this._precioHora;
  }
  get estado() {
    return this._estado;
  }
  get totalHoras() {
    return this._totalHoras;
  }

  set id(newId) {
    this._id = newId;
  }
  set longitud(newLongitud) {
    this._longitud = newLongitud;
  }
  set precioHora(newPrecioHora) {
    this._precioHora = newPrecioHora;
  }
  set estado(newEstado) {
    this._estado = newEstado;
  }
  set totalHoras(newTotalHoras) {
    this._totalHoras = newTotalHoras;
  }

  toString() {
    return `
    id: ${this.id}
    longitud: ${this.longitud}
    precioHora: ${this.precioHora}
    estado: ${this.estado}
    total horas: ${this.totalHoras}

     `;
  }

  calcularPrecioTotal() {
    return this.totalHoras * this._precioHora;
  }
}
