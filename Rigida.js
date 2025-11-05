"use strict";

class Rigida extends Tabla {
  
static descuento = 0.95; 
  constructor(id, longitud, precioHora, estado, totalHoras) {
    super(id, longitud, precioHora, estado, totalHoras);
   
  }

   calcularPrecioTotal() {
   return super.calcularPrecioTotal() * Rigida.descuento;
  }


}