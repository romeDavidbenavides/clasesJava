//EJERICIO 1

class Vehiculo{

    constructor(marca,modelo,año){
    
   this.marca=marca; 
   this.modelo=modelo; 
   this.año=año; 
   }
    traer(){
    console.log('la marca es:'+this.marca+' y el modelo'+this.modelo+' con año '+this.año);
   }
}
class Coche extends Vehiculo {
    constructor(marca, modelo, año, numeroPuertas) {
    super(marca, modelo, año); 
    this.numeroPuertas = numeroPuertas;
  }
}
class moto extends Vehiculo{
    constructor(marca, modelo, año, cilindraje){
        super(marca, modelo, año); 
        this.cilindraje=cilindraje;
    }
}
let miCoche= new Coche('mazda','cx30',2026,4);
miCoche.traer();

//EJERCICIO 2

class SistemaClases{

    constructor(nombre,edad,salario){
    this.nombre=nombre; 
    this.edad=edad; 
    this.salario=salario;
    }
    calcularSalario(){
        console.log('el salario del empleado :'+this.nombre+ 'es : '+this.salario);
    }
}
class Gerente extends SistemaClases{
    constructor(nombre,edad,salario,bonificacion){
        super(nombre,edad,salario);
        this.bonificacion=bonificacion;
    }
    calcularSalario(){
       let resultado= this.salario+this.bonificacion;
       console.log('el salario del empleado'+this.nombre+ 'es: '+resultado);
    }

}
class Desarrollador extends SistemaClases{
    constructor(nombre,edad,salario,lenguaje){
        super(nombre,edad,salario);
        this.lenguaje=lenguaje;
    }
}

let empleado1 = new SistemaClases("Laura", 30, 2000);
empleado1.calcularSalario();
let gerente1 = new Gerente("Carlos", 40, 3000, 1000);
gerente1.calcularSalario();
let dev1 = new Desarrollador("Ana", 25, 2500, "JavaScript");
dev1.calcularSalario();

//EJERCICIO 3 

class Producto{
    constructor(nombre,precio,marca){
        this.nombre=nombre;
        this.precio=precio;
        this.marca=marca;
    }
    descripcion(){
        console.log('el nombre es :'+this.nombre+ 'el precio :'+this.precio+'  de la marca '+this.marca);

    }
   
}
 class Telefono extends Producto{
    constructor(nombre,precio,marca,almacenamiento,ram){
  
        super(nombre,precio,marca);
        this.almacenamiento=almacenamiento;
        this.ram=ram;
    }
    mostrarDetalles() {
        console.log('nombre prodcuto:' +this.nombre+ 'almacenamiento: '+this.almacenamiento+ 'RAM: '+this.ram);

    }

    }
class Laptop extends Producto{
    constructor(nombre,precio,marca,procesador,pulgadas){
  
        super(nombre,precio,marca);
        this.procesador=procesador;
        this.pulgadas=pulgadas;
    }

}

let producto1 = new Producto("Televisor LG", 1800, "LG");
producto1.descripcion();
let telefono1 = new Telefono("iPhone 15", 5000, "Apple", "256GB", "8GB");
telefono1.mostrarDetalles();

//EJERCICIO 4 

class Figura {
    constructor(color) {
        this.color = color;
        
    }

    area() {
        return 0;
    }
}

class Rectangulo extends Figura {
    constructor(color, base, altura) {
        super(color);
        this.base = base;
        this.altura = altura;
    }

    area() {
        let resul= this.base * this.altura;
        console.log('el area es:' +resul);
    }
}

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
    }

    area() {
        let resultado= Math.PI * this.radio * this.radio;
        console.log('el area es:'+resultado);
    }
}
let rectangulo1 = new Rectangulo("rojo", 5, 10);
rectangulo1.area();
let rectangulo2 = new Rectangulo("verde", 8, 4);
rectangulo2.area();
let circulo1 = new Circulo("azul", 3);
circulo1.area();
let circulo2 = new Circulo("negro", 7);
circulo2.area();

//EJERCICIO 5 
class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    emitirSonido() {
        console.log('el '+this.nombre+ 'hace un sonido');
    }
}
class Perro extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad);
    }

    emitirSonido() {
        console.log(this.nombre+ 'dice: guau');
    }
}
class Gato extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad);
    }

    emitirSonido() {
        console.log(this.nombre+ 'dice: miau');
    }
}

let perro1 = new Perro('Firulais', 4);
perro1.emitirSonido();  
let gato1 = new Gato('Michi', 2);
gato1.emitirSonido();  
let animal1 = new Animal('animal', 1);
animal1.emitirSonido();




   

   
