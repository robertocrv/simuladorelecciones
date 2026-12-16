// ----- Clases -----

// Clase Persona
class Persona {
    
    constructor(nombre, apellidos, fehcaNacimiento, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fehcaNacimiento = fehcaNacimiento;
        this.dni = dni;
        this.cp = cp;

        this.mesaAsignada=false;
    }

    esMayorDeEdad(){
        
        if(this.dameAnios()>=18) return true;
        else return false;
    }
    esMenordeEdad(){
            return (this.dameAnios()<18);
            
    }
    dameAnios(){
        
        let dia = this.fehcaNacimiento.split("/")[0];
        let mes = this.fehcaNacimiento.split("/")[1];
        let anio = this.fehcaNacimiento.split("/")[2];

        let fecha=new Date(anio,mes-1,dia); 0-11
        let ahora=Date.now();
        let anios = (ahora-fecha)/1000/60/60/24/365;
        //console.log(anios);
        return anios;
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
        // Opcion 1
        
        let indiceBorrar=null
        this.candidatos.forEach((c,index)=>{
            if(c.nombre== candidato.nombre && c.apellidos==candidato.apellidos){
                // elimino esa fila
                indiceBorrar=index
            }

        });
        

        // Opcion 2

        // let indiceBorrar= this.candidatos.findIndex((c)=>candidato===c);
        // this.candidatos.splice(indiceBorrar,1);

        // Opcion 3
        /*
        this.candidatos.forEach((c,index)=>{
            if(c.nombre== candidato.nombre && c.apellidos==candidato.apellidos){
                // elimino esa fila
                this.candidatos.splice(index,1);
            }

        });
        */
    }
}

class Candidato{
    constructor(nombre, apellidos, siglas,orden=1){
    this.nombre= nombre;
    this.apellidos= apellidos;
    this.siglas= siglas;
    this.orden=orden;
    }
}

// mesas
class Mesa{

    constructor(id,localidad,numeroMesa,cp){
        this.id=id;
        this.localidad=localidad;
        this.numeroMesa=numeroMesa;
        this.cp=cp;
        this.censo=[];
    }

}
