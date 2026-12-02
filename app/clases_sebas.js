// ----- Clases -----

// Clase Persona
class Persona {
    
    constructor(nombre, apellidos, edad, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;

    }

    esMayorDeEdad(){
        if ( this.edad >=18){
            return true;
        }else{
            return false;
        }
    }
    esMenordeEdad(){

            return this.edad < 18;
            
    }
}

// Clase Organización
class organizacion {
    constructor(siglas, nombre) {
        this.siglas = siglas;
        this.nombre = nombre;
    }
}

// Instancia de la clase Persona 

const personas = []; 

for (let i = 1; i <= 9999; i++) {
    personas.push(eval("p" + i));
}

// Instancia de la clase Organización
// Array 
const listaPartidos = [
    PP, PSOE, VOX, SUMAR, PODEMOS,
    IU, PACMA, CS, SALF, FO,
    RECORTES_CERO, PCTE, PUMJ, FE_DE_LAS_JONS, ESCANOS_EN_BLANCO,
    ERC, JUNTS, EH_BILDU, EAJ_PNV, BNG,
    CCa, UPN, COMPROMIS, MAS_MADRID, COMUNS,
    CUP, TERUEL_EXISTE, SORIA_YA, PRC, NC_BC,
    PAR, CHA, MES, GBai, UPL,
    XAV, ADELANTE_ANDALUCIA, ANDALUCIA_POR_SI, FORO, EV
];

// Mapa  
const mapaOrganizaciones = new Map();
listaPartidos.forEach(partido => {
    mapaOrganizaciones.set(partido.siglas, partido);
});

// Clase circunscripción
class Circunscripcion {
  constructor(nombre, censo, personasAElegir, mesas = []) {
    if (!Array.isArray(mesas)) {
      throw new TypeError("El parámetro 'mesas' debe ser un array de instancias de Mesa.");
    }
    this.nombre = nombre;
    this.censo = censo;
    this.personasAElegir = personasAElegir;
    this.mesas = mesas;
  }
}