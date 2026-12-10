// INSTANCIAS OBJETOS PERSONA --> personas
const objPersonas = [];

for (let i = 0; i < personas.length; i++) {
    objPersonas.push(new Persona(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}



// INSTANCIAS OBJETOS PARTIDOS --> partidos
const objPartidos = [];

for (let i = 0; i < partidos.length; i++) {

    let siglas = "";

    for (let j = 0; j < organizaciones.length; j++) {
        if (organizaciones[j][1].toLowerCase() === partidos[i][2].toLowerCase()) {
            siglas = organizaciones[j][0];
            break;
        }
    }

    objPartidos.push(new Partido(partidos[i][0], partidos[i][1], partidos[i][2], siglas));
}



// INSTANCIAS OBJETOS CANDIDATOS --> candidatos
const objCandidatos = [];
const contadorPosicion = new Map();

for (let i = 0; i < candidatos.length; i++) {

    let orden = 0;

    if (contadorPosicion.has(candidatos[i][2])) {
        orden = contadorPosicion.get(candidatos[i][2]) + 1;
        contadorPosicion.set(candidatos[i][2], orden);
    } else {
        orden = 1;
        contadorPosicion.set(candidatos[i][2], orden);
    }

    objCandidatos.push(new Candidato(candidatos[i][0], candidatos[i][1], candidatos[i][2], orden));
}



// ASIGNAR CANDIDATOS A PARTIDOS
objPartidos.forEach((p) => {
    let candidatosFiltrados = objCandidatos.filter((c) => c.siglas === p.siglas);
    candidatosFiltrados.forEach((c) => { p.asignarCandidato(c); });
});



// iNSTANCIAS OBJETOS MESAS --> mesas
const objMesas = [];
// HACER CON FOREACH


// GENERAR CENSO

const censo = objPersonas.filter((p)=>p.esMayorDeEdad());