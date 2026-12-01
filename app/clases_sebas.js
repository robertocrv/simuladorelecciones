class persona {
    
    constructor(nombre, apellidos, edad, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;

    }

    esMayorDeEdad(){
        if ( this.edad >=18){
            return true;
        }else{
            return false;
        }
    }
    esMayorDeEdad(){

            return this.edad < 18;
            
    }
}