"use strict";

const tablaFlexible1 = new Flexible(1, 2, 15, true, 10);
const tablaFlexible2 = new Flexible(2, 2.5, 15, true, 20);
const tablaRigida1 = new Rigida(3, 3, 15, true, 30);
const tablaRigida2 = new Rigida(4, 2, 15, true, 40);
const tablaStandard1 = new Standard(5, 4, 15, true, 50);
const tablaStandard2 = new Standard(6, 3.5, 15, true, 60);

const cliente1 = new Cliente("Juan", "1", 2000, []);
const cliente2 = new Cliente("Alfonso", "2", 2020, []);
const cliente3 = new Cliente("Pablo", "3", 2025, []);

clientes.push(cliente1, cliente2, cliente3);
tablas.push(
  tablaFlexible1,
  tablaFlexible2,
  tablaRigida1,
  tablaRigida2,
  tablaStandard1,
  tablaStandard2
);




function alquilarTabla() {
  const dniCliente = document.getElementById("dni-cliente").value;
  const cantidadHoras = parseInt(
    document.getElementById("cantidad-horas").value
  );
  const idTabla = parseInt(document.getElementById("idTabla").value);
  const resultado = document.getElementById("resultado");
  const indiceTabla = searchOnTablas(idTabla, tablas);
  const indiceCliente = searchOnClientes(dniCliente, clientes);

  if (indiceCliente == -1)
    return (resultado.innerHTML = `Ese cliente no existe`);
  if (indiceTabla == -1) return (resultado.innerHTML = `Esa tabla no existe`);

  tablas[indiceTabla].totalHoras = cantidadHoras;
  clientes[indiceCliente].tablasAlquiladas.push(tablas[indiceTabla]);

  

  resultado.innerHTML = `<pre>${clientes[indiceCliente].alquilarTabla()}</pre>`;
}

function devolverTabla(){
 const dniCliente = document.getElementById("dni-cliente-devolver").value;
  
  const idTabla = parseInt(document.getElementById("idTabla-devolver").value);
  const resultado = document.getElementById("resultado-devolver");
  const indiceCliente = searchOnClientes(dniCliente, clientes);
  const indiceTabla = searchOnTablas(idTabla, clientes[indiceCliente].tablasAlquiladas);

  if (indiceCliente == -1)
    return (resultado.innerHTML = `Ese cliente no existe`);
  if (indiceTabla == -1) return (resultado.innerHTML = `Esa tabla no la tiene alquilada`);

resultado.innerHTML = `${clientes[indiceCliente].devolverTabla()}`



}

function clienteAntiguo(){

    // me quedó incompleto
// recorrer array de clientes para comprar los años de inicio. ir poniendo en nueva array el año más antiguo de inicio, para ver el más viejo. 


const num = 0; 
const newArr = [];
for (let i = 0; i < clientes.length; i++) {
  const element = clientes[i];
  
if (element > num) newArr.push(element);
}


}