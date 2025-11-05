"use strict";

class Cliente {
  constructor(nombre, dni, añoInicio, tablasAlquiladas = []) {
    this._nombre = nombre;
    this._dni = dni;
    this._añoInicio = añoInicio;
    this._tablasAlquiladas = tablasAlquiladas;
  }

  get nombre() {
    return this._nombre;
  }
  get dni() {
    return this._dni;
  }
  get añoInicio() {
    return this._añoInicio;
  }
  get tablasAlquiladas() {
    return this._tablasAlquiladas;
  }

  set nombre(newNombre) {
    this._nombre = newNombre;
  }
  set dni(newDni) {
    this._dni = newDni;
  }
  set añoInicio(newAñoInicio) {
    this._añoInicio = newAñoInicio;
  }
  set tablasAlquiladas(newTablasAlquiladas) {
    this._tablasAlquiladas = newTablasAlquiladas;
  }





// A los efectos de optimizar el tiempo y la legibilidad, los clientes podrán alquilar una sola tabla por vez. 

  alquilarTabla() {
    if (this.tablasAlquiladas[0].estado == false) {
      this.tablasAlquiladas.shift();

      return `Esa tabla no está disponible`;
    } else {
      this.tablasAlquiladas[0].estado = false;

      return ` 
        El precio total será de : ${this.tablasAlquiladas[0].calcularPrecioTotal()}
        El cliente que la alqulió es : ${this.nombre}
       La tabla alquilada es la : ${this.tablasAlquiladas[0].id}
       La cantidad de horas de alquiler es de : ${this.tablasAlquiladas[0].totalHoras}
 `;
    }
  }



devolverTabla(){

if(this._tablasAlquiladas.length < 1) return `No tiene tablas alquiladas`;

this.tablasAlquiladas[0].estado = true;
this.tablasAlquiladas.shift();
return `La tabla ha sido devuelta con éxito`;

}

mostrarTablaAlquilada(){

    if(this._tablasAlquiladas.length < 1) return `No tiene tablas alquiladas`;

    return `La tabla alquilada es ${this.tablasAlquiladas[0]}`;



}


}
