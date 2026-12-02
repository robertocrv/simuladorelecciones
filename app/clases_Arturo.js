class Personas{

    constructor(nombre, apellidos, fecha_nac, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fecha_nac = fecha_nac;
        this.dni = dni;
        this.cp = cp;
    };

    esMayor(){
        if(this.dameAnios>= 18){
            return true;
        }else{
            return false;
        };
    };

    esMenor(){
        if(this.dameAnios < 18){
            return true;
        }else{
            return false;
        }
    }

    dameAnios(){
        let dia= this.fecha_nac.split("/")[0];
        let mes= this.fecha_nac.split("/")[1];
        let year= this.fecha_nac.split("/")[2];

        let fecha = new Date(year, mes - 1, dia);

        let ahora= Date.now();
        let anios = (ahora - fecha) / 1000 / 60 / 60 / 24 / 365;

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