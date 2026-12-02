// ----- Clases -----

// Clase Persona
class Persona {
    
    constructor(nombre, apellidos, fehcaNacimiento, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fehcaNacimiento = fehcaNacimiento;
        this.dni = dni;
        this.cp = cp;

    }

    esMayorDeEdad(){
        // "31/01/1983"
        
            console.log(this.dameAnios());
        if ( this.dameAnios() >= 18){
            return true;
        }else{
            return false;
        }
    }
    esMenordeEdad(){
            return this.dameAnios() < 18;
            
    }
    dameAnios(){
        
        let dia = this.fehcaNacimiento.split("/")[0];
        let mes = this.fehcaNacimiento.split("/")[1];
        let anio = this.fehcaNacimiento.split("/")[2];

        let fechaNacimiento = new Date(anio, mes - 1, dia);
        let anios = Date.now() /1000 / 60 / 60 / 24 / 365;
    }
}

// Clase Organización
class organizacion {
    constructor(siglas, nombre) {
        this.siglas = siglas;
        this.nombre = nombre;
    }
}

class Partido {
    constructor(circunscripcion, id, nombre, candidato = null) {
        this.circunscripcion = circunscripcion;
        this.id = id;
        this.nombre = nombre;
        this.candidato = candidato;
    }
}
