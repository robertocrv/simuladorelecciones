// INSTANCIAS OBJETOS PERSONA --> personas
const personas = []; 

for (let i = 1; i <= 10000; i++) {
    personas.push(eval("p" + i));
}

// INSTANCIAS OBJETO ORGANIZACION --> mapaOrganizaciones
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

const mapaOrganizaciones = new Map();

listaPartidos.forEach(partido => {
    mapaOrganizaciones.set(partido.siglas, partido);
});



console.log(personas);
console.log(personas[0].edad + " --> "+ personas[0].esMayor());



