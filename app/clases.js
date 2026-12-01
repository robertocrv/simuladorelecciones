class Persona {
    constructor(nombre, apellidos, edad, dni, cp) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;
    }

    esMayor() {
        if (this.edad >= 18) return true;
        else return false;
    }

    esMenor() {
        return (this.edad < 18);
    }
}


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