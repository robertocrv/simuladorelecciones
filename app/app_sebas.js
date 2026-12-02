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

// YA TENEMOS LOS OBJETOS PERSONAS EN EL ARRAY personas.

// const pers1 = new Persona("Sebas","Nuñez","21","77636092Y","02400");

console.log(personas);
console.log(personas[0].edad + " --> "+ personas[0].esMayorDeEdad());



