//let array=['manzana','pera' ,'sandia'];
//console.log(array[0]);
//PUSH AÑADIR 
//pop quitar ultimo elemento
//includesw
//array[2]='mango'}

const persona={
    nombre:'ana',
    edad:80,
    profesion:'desarrolladora',
    gustos:['carros','motos']

};
console.log(persona.nombre);
console.log(persona['edad']);
 //persona.gustos.push("cocinar")
 //persona.edad=85;
 //delete persona.pais;
 //console.log(Object.keys(persona));//acceder a la clave

 //FUNCIONES 
 function saludar(){
    console.log('hola');
 };
 saludar();

 function resta(a,b){
    return a-b;
 };
 resta(2,4);

 //funcion que reciba una edad 
 //verificque que edad  con un inf por fuera de
 // de la funcion 
 //llamar a la funcio y valida 
 function validar(edad){
    let  edad =prompt("ingrese nombre");
 };

 if (edad<18){
    console.log('eres menor de edad');
 }else if(edad>=18){
    console.log('eres mayor de edad')

 }