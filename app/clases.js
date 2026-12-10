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
        this.candidatos = [];
    }

    asignarCandidato(candidato) {
        this.candidatos.push(candidato);
    }

    eliminarCandidato(candidato) {
        let indiceBorrar = candidato.findIndex((c)=> candidato === c);
        this.candidatos.splice(indiceBorrar, 1);
    }
}



// CLASE CANDIDATO
class Candidato {
    constructor(nombre, apellidos, siglas, orden) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.siglas = siglas;
        this.orden = orden;
    }
}



// CLASE MESA
class Mesa {
    constructor(id, localidad, numeroMesa, codigoPostal) {
        this.id = id;
        this.localidad = localidad;
        this.numeroMesa = numeroMesa;
        this.codigoPostal = codigoPostal;
    }
}