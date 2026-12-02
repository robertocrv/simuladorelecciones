class Persona{

    constructor(nombre, apellidos, fechaNacimiento, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.cp = cp;
    }

    esMayor(){
        if(this.dameAnios()>=18) return true;
        else return false;
    }

    esMenor(){
        return (this.dameAnios()<18);
    }

    dameAnios(){
        //"31/01/1983"
        let dia=this.fechaNacimiento.split("/")[0];
        let mes=this.fechaNacimiento.split("/")[1];
        let anio=this.fechaNacimiento.split("/")[2];

        let fecha=new Date(anio,mes-1,dia); 0-11
        let ahora=Date.now();
        let anios = (ahora-fecha)/1000/60/60/24/365;
        //console.log(anios);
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