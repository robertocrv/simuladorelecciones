// CLASE PERSONA
class Persona {
    constructor(nombre, apellidos, fechaNacimiento, dni, cp) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.cp = cp;
    }

    esMayorDeEdad() {
        return this.calcularEdad() >= 18;
    }

    esMenorDeEdad() {
        return this.calcularEdad() < 18;
    }

    calcularEdad() {
        let dia = this.fechaNacimiento.split("/")[0];
        let mes = this.fechaNacimiento.split("/")[1];
        let year = this.fechaNacimiento.split("/")[2];

        let fecha = new Date(year, mes - 1, dia);
        let fechaActual = Date.now();
        let years = parseInt((fechaActual - fecha) / 1000 / 60 / 60 / 24 / 365);
        return years;
    }
}

// CLASE PARTIDO
class Partido {
    constructor(circunscripcion, id, nombre, siglas) {
        this.circunscripcion = circunscripcion;
        this.id = id;
        this.nombre = nombre;
        this.siglas = siglas;
    }
}





class organizacion {
    constructor(siglas, nombre) {
        this.siglas = siglas;
        this.nombre = nombre;
    }
}

