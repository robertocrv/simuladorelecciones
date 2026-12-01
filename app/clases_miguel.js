class Persona {

    constructor(nombre, apellidos, edad, dni, cp) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;
    }

    esMayor() {
        return this.edad >= 18;
    }

    esMenor() {
        return this.edad < 18;
    }
}