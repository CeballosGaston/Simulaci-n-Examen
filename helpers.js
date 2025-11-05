"use strict";

function searchOnClientes(dni, arr) {
  let posicion = -1;

  if (arr.length < 1) return posicion;

  let index = 0;

  do {
    if (arr[index].dni == dni) posicion = index;
    index++;
  } while (index < arr.length && posicion == -1);
  return posicion;
}

function searchOnTablas(id, arr) {
  let posicion = -1;

  if (arr.length < 1) return posicion;

  let index = 0;

  do {
    if (arr[index].id == id) posicion = index;
    index++;
  } while (index < arr.length && posicion == -1);
  return posicion;
}