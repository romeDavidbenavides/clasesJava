const prompt = require("prompt-sync")();
//VARIABLES
let nombre =prompt("ingrese nombre");
let edad= prompt("ingresa edad");
esEsteudiante=true;
console.log("el nombre es " +nombre+ "y su edad es "+edad);


let variable;
let variable_nula=null;
console.log("sin valor "+variable);
console.log("ahora sin valor "+variable_nula);


let año=Number(prompt("ingresa tu año de nacimeinto"));
let actual=2025;
let resultado=actual- año;
console.log("tu edad es de :  "+ resultado);

let num1=Number(prompt("ingresa un numero"));
let num2=Number(prompt("ingresa un numero"));
operacion= num1-num2;
console.log("el resultado de esa dificil operacion es : "+operacion);

//CONDICONALES
let edad = Number(prompt("Ingresa tu edad:"));
if (edad>=18){
    console.log("eres mayor de edad");
} else{
    console.log("aun eres menor");
}

let numero= Number(prompt("Ingresa un numero:"));
if (numero>0){
    console.log("es positivo");
} else if(numero <0) {
    console.log("es negativo");
}else{
    console.log("es cero");
}

//CICLOS WHILE
let contador=1;
let numero=Number(prompt("ingrese un numero"));

while (contador<=numero) {
  console.log("Contador:", contador);
  contador++;
}

let contraseña = "";
while (contraseña !== "1234") {
  contraseña = prompt("Ingresa la contraseña:");
}
