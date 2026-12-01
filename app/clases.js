class Persona {

    constructor(nombre, apellidos, edad, dni, cp) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;
    }

    esMayorDeEdad() {
        return this.edad >= 18;
    }

    esMenorDeEdad() {
        return this.edad < 18;
    }
}