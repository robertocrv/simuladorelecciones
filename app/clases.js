class Persona{

    constructor(nombre, apellidos, fechaNacimiento, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fechaNacimiento = fechaNacimiento;
        this.dni = dni;
        this.cp = cp;
        this.asignadoEnMesa=false;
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
        this.candidatos=[];
    }

    asignarCandidato(candidato){
        this.candidatos.push(candidato);
    }

    eliminarCandidato(candidato){
        //OPCION 1
        // this.candidatos.forEach((c,index,arr)=>{  
        //     if(c.nombre==candidato.nombre && c.apellidos==candidato.apellidos){
        //         // elimino esa fila
        //         arr.splice(index,1);
        //     }
        // });

        // OPCION 2
        let indiceBorrar= this.candidatos.findIndex((c)=>candidato===c);
        this.candidatos.splice(indiceBorrar,1);
    }
}

class Candidato{
    constructor(nombre, apellidos, siglas, orden=1){
        this.nombre = nombre;
        this.apellidos=apellidos;
        this.siglas=siglas;
        this.orden=orden;
    }
}


class MesaElectoral{
    constructor(id, localidad, numero,cp){
        this.id=id;
        this.localidad=localidad;
        this.numero=numero;
        this.cp=cp;
        this.censo=[];
        this.resultados= new Map(); //clave --> siglas, valor = votos
    }
}