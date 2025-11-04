const prompt = require("prompt-sync")();

//CALCULADORA DE PROPINA ---------------------------------------------------
function  calcularPropina(total,porcentaje){
result=total + total*porcentaje;
console.log('el valor total a pagar es :',result)
};


calcularPropina(1000,0.1)


//VALIDAR CONTRASEÑA-------------------------------------------------

function contraseña(contra){   

//let contra='david3esteban';

if (contra.length>=8){
    if ((/[A-Z]/).test(contra)){
        if ((/[0-9]/).test(contra)){
            console.log('contraseña si es valida')
        }else{
            console.log('le falta un numero')
        }
    }else{
        console.log('le falta una letra')
    }
}else{
    console.log('debe contener almenos 8 caracteres')
}
};
contraseña('david3esteban');

//3.INVENTARIO-----------------------------------------------------------------

function validar(nom){
const inventario = [
    { nombre: "camisa", precio: 20 },
    { nombre: "zapatos", precio: 50 }
    ];
//const nom='camisa';
    for (let i = 0; i<inventario.length; i++) {
     if (inventario[i].nombre==nom){
            console.log('si existe' + inventario[i].nombre + 'en el inventario');
            break;
        }
    }
};
validar('camisa');


//PROMEDIO DE NOTAS -------------------------------------------------
function promedionotas(n1,n2,n3,n4){


    let notas=[n1,n2,n2,n4];
    let acumulado=0;
    for (let i=0; i<notas.length;i++){
        acumulado=acumulado+notas[i]
    };

    let promedio=(acumulado/notas.length).toFixed(2);
    console.log('el promedio de las notas fue de '+promedio);
};
promedionotas(5,4,5,4);


//USUARIO CON EDAD MINIMA-----------------------------------------

const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Beto", edad: 17 },
    { nombre: "Carla", edad: 32 },
    { nombre: "Daniel", edad: 19 },
    { nombre: "Elena", edad: 15 }
];
for (let i=0; i<usuarios.length;i++){
    if (usuarios[i].edad >=18){
        console.log('el usuairo '+ usuarios[i].nombre + ' es mayor de esa edad');
    }
};



//CONTADOR DE PALABRAS ---------------------------------------------
function contador_letras(palabra){


 //let palabra='david'
 resultado=palabra.split('');
 conteo=resultado.length
 console.log('el numero de palabras es de ' +conteo);
};
contador_letras('david');



// APP DE BANCO-----------------------------------------------------
let saldo=Number(prompt('ingrese su saldo actual'));
let retiro = Number(prompt('ingrese el valor a retirar'));
function retiros(saldo,retiro){

resta=saldo-retiro;
if (resta<=0){
    console.log('saldo insuficiente');
}else{
    console.log('actualmente cuenta con: '+resta);

    }
};
retiros(saldo,retiro);






