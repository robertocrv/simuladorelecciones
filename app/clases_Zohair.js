class Persona{

    constructor(nombre, apellidos, edad, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;
    };

    esMayor(){
        if(this.edad >= 18){
            return true;
        }else{
            return false;
        };
    };

    esMenor(){
        if(this.edad < 18){
            return true;
        }else{
            return false;
        };
    };
}