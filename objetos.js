//PRESTAMO DE LIBROS

function libros(titulo,autor){
    this.titulo=titulo;
    this.autor=autor;
    this.prestado=false;

//creo una propiedad llamada prestar 
this.prestar=function(){


if (this.prestado==false){
    console.log('el libro '+this.titulo+ ' esta disponible')
    this.prestado=true;
}else if(this.prestado==true){
    console.log('el libro '+this.titulo+ '  No esta disponible')
    
};
}
}
let libro=new libros("100 años", "Garbriel");
libro.prestar();
libro.prestar();