const persona = {
    nombre:'ana',
    apellido:'alvaro',
    nombreCompleto: function(){
        return persona.nombre+ " " + persona.apellido
    },
    edad:80,
    contacto:{
        email:{
            personal:'ana@gmail.com',
            trabajo:'trabajo@email.com'
        }
    }
}
console.log(persona.nombre);
console.log(persona.contacto.email.trabajo);
console.log(persona.nombreCompleto());


//CON MATH 
//console.log(Math.PI);