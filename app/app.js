// INSTANCIAS OBJETOS PERSONA --> personas
const objetosPersona = [];

for (let i = 0; i < personas.length; i++) {
    objetosPersona.push(new Persona(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}

console.log(objetosPersona);
console.log("La persona en la posición 0 es " + objetosPersona[0].esMayor());

//INSTANCIO PARTIDOS
const objetosPartido = [];

for (let i = 0; i < partidos.length; i++) {
    let siglas = "";

    for (let j = 0; j < organizaciones.length; j++) {
        if (organizaciones[j][1].toLowerCase() == partidos[i][2].toLowerCase()) {
            siglas = organizaciones[j][0];
            break;
        }
    }

    let part = new Partido(partidos[i][0], partidos[i][1], partidos[i][2], siglas);
    objetosPartido.push(part);
}

console.log(objetosPartido);


//CREAR CANDIDATOS Y ASOCIAR PARTIDOS
const objetosCandidatos = [];
const contadorPosicion = new Map();

for (let i = 0; i < candidatos.length; i++) {
    let orden = 1;

    if (contadorPosicion.has(candidatos[i][2])) {
        orden = contadorPosicion.get(candidatos[i][2]) + 1;
        contadorPosicion.set(candidatos[i][2], orden);
    } else {
        contadorPosicion.set(candidatos[i][2], orden);
    }

    let cand = new Candidato(candidatos[i][0], candidatos[i][1], candidatos[i][2], orden);
    objetosCandidatos.push(cand);
}

console.log(objetosCandidatos);

objetosPartido.forEach((p) => {
    let candidatosSeleccionados = objetosCandidatos.filter((c) => { return c.siglas == p.siglas });
    candidatosSeleccionados.forEach((c) => p.asignarCandidato(c));
});

console.log(objetosPartido);

//CREAR CRICUNSCRIPCIONES Y MESAS
const objetosMesas = [];

datosMesas.forEach((mesa, i) => {
    objetosMesas.push(new MesaElectoral(mesa[0], mesa[1], mesa[2], mesa[3]));
});

console.log(objetosMesas);

//GENERAR CENSO
const censo = objetosPersona.filter((p) => p.esMayor());
console.log("---------INICIO SIMULACIÓN---------");
console.log("Personas Total: " + objetosPersona.length);
console.log("Censo Total(Mayores de 18 años): " + censo.length);

//DETECTAR MESAS ELECTORALES POR CP
const mesasEnCP = new Map();

objetosMesas.forEach((mesa) => {
    if (!mesasEnCP.has(mesa.cp)) {
        mesasEnCP.set(mesa.cp, [mesa]);
    } else {
        let misMesas = mesasEnCP.get(mesa.cp);
        misMesas.push(mesa);
        mesasEnCP.set(mesa.cp, misMesas);
    }


});

console.log(mesasEnCP);

for (let [cp, mesas] of mesasEnCP) {
    let censoMesas = censo.filter((p) => p.cp == cp);
    censoMesas.forEach((votante) => {
        let aleatorio = Math.floor(Math.random() * mesas.length);
        mesas[aleatorio].censo.push(votante);
        votante.asignadoEnMesa = true;
    });
};

let sumaTotalMesas = 0;

objetosMesas.forEach((mesa) => {
    console.log(mesa.localidad + "-" + mesa.numero + "-" + mesa.censo.length);
    sumaTotalMesas += mesa.censo.length;
});

console.log("Personas asignadas a mesas " + censo.filter((p) => p.asignadoEnMesa == true).length);
console.log("Personas sin asingar a mesa: " + censo.filter((p) => p.asignadoEnMesa == false).length);
console.log("Personas asignadas a mesas sumadas una a una: " + sumaTotalMesas);

//ASIGNAMOS LOS RESTANTES A LAS MESAS MAS CERCANAS