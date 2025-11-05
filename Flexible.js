
"use strict";

class Flexible extends Tabla {
  
    static suplemento = 1.10;

  constructor(id, longitud, precioHora, estado, totalHoras) {
    super(id, longitud, precioHora, estado, totalHoras);
   
  }


  calcularPrecioTotal() {
   return super.calcularPrecioTotal() * Flexible.suplemento;
  }



}