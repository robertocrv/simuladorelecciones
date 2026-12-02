// INSTANCIAS OBJETOS PERSONA --> personas
const objPersonas = [];
for (let i = 0; i < personas.length; i++) {
    objPersonas.push(new Persona(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}

// INSTANCIAS OBJETOS PARTIDOS --> partidos
const objPartidos = [];
for (let i = 0; i < partidos.length; i++) {
    objPartidos.push(new Partido(partidos[i][0], partidos[i][1], partidos[i][2]));
}