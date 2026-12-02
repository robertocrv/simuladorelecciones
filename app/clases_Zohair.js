class Persona{

    constructor(nombre, apellidos, fechaNac, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fechaNac = fechaNac;
        this.dni = dni;
        this.cp = cp;
    };

    esMayor(){
        if(this.dameAnios()>18) return true;
        else return false;
    };

    esMenor(){
        return (this.dameAnios()<18);
    };

    dameAnios(){
        let dia = this.fechaNac.split("/")[0];
        let mes = this.fechaNac.split("/")[1];
        let anio = this.fechaNac.split("/")[2];

        let fecha = new Date(anio,mes-1,dia);
        let ahora = Date.now();

        let anios = (ahora - fecha)/1000/60/60/24/365;
        console.log(anios);
        return anios;
    }
}

class organizacion {
    constructor(siglas, nombre) {
        this.siglas = siglas;
        this.nombre = nombre;
    }
}

class Partido {
    constructor(circunscripcion, id, nombre, siglas) {
        this.circunscripcion = circunscripcion;
        this.id = id;
        this.nombre = nombre;
        this.siglas = siglas;
    }
}

class Circunscripcion {
  constructor(codigo, nombre, personasAElegir, mesas = []) {
    if (!Array.isArray(mesas)) {
      throw new TypeError("El parámetro 'mesas' debe ser un array de instancias de Mesa.");
    }
    this.codigo = codigo;
    this.nombre = nombre;
    this.personasAElegir = personasAElegir;
    this.mesas = mesas;
  }
}