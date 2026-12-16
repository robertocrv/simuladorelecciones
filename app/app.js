// INSTACION OBJETOS PERSONA --> personas
const objetosPersona = [];

for (let i = 0; i < personas.length; i++) {
    objetosPersona.push(new Persona(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}

console.log(objetosPersona);
console.log("La persona en la posicion 0 es mayor: " + objetosPersona[0].esMayor())

// INSTANCIO OBJETOS PARTIDOS
//partidos
//organizaciones
const objetosPartido = [];

for (let i = 0; i < partidos.length; i++) {

    let siglas = "";
    for (let j = 0; j < organizaciones.length; j++) {
        if (organizaciones[j][1].toLowerCase() == partidos[i][2].toLowerCase()) {
            siglas = organizaciones[j][0];
            break;
        }
    }

    objetosPartido.push(new Partido(partidos[i][0], partidos[i][1], partidos[i][2], siglas, partidos[i][3]));
}

console.log(objetosPartido);


// CREAR CANDIDATOS Y ASOCIAR A PARTIDOS
// los candidatos estan en el array candidatos

const objetosCandidatos = [];
const contadorPosicion = new Map();

for (let i = 0; i < candidatos.length; i++) {
    let orden = 0;
    if (contadorPosicion.has(candidatos[i][2])) {
        orden = contadorPosicion.get(candidatos[i][2]);
        orden += 1;
        contadorPosicion.set(candidatos[i][2], orden)
    } else {
        orden = 1;
        contadorPosicion.set(candidatos[i][2], orden)
    }
    let cand = new Candidato(candidatos[i][0], candidatos[i][1], candidatos[i][2], orden)
    objetosCandidatos.push(cand);
}

console.log(objetosCandidatos);


objetosPartido.forEach((p) => {
    let candidatosSeleccionados = objetosCandidatos.filter((c) => { return c.siglas == p.siglas });
    console.log(p.siglas, candidatosSeleccionados);
    candidatosSeleccionados.forEach((c) => { p.asignarCandidato(c) });
});



console.log(objetosPartido);

// CREAR CIRCUNCRIPCIONES Y MESAS.
//datosMesas
const objetosMesas = [];

datosMesas.forEach((mesa) => {
    objetosMesas.push(new MesaElectoral(mesa[0], mesa[1], mesa[2], mesa[3]));
});

console.log(objetosMesas);


// GENERAR CENSO

const censo = objetosPersona.filter((p) => p.esMayor());
console.log("-------------INICIO SIMULACIÓN ---------------");
console.log("Personas Total: " + objetosPersona.length);
console.log("Censo Total (Mayores de 18 años): " + censo.length);

// Detectar Mesas Electorales por CP
const mesasEnCP = new Map();

objetosMesas.forEach((mesa) => {
    if (!mesasEnCP.has(mesa.cp)) {
        mesasEnCP.set(mesa.cp, [mesa]);

    } else {
        let mismesas = mesasEnCP.get(mesa.cp); // recupero valor que tiene
        mismesas.push(mesa);                 //lo modifico añadiendo lo nuevo
        mesasEnCP.set(mesa.cp, mismesas);     // lo vuelvo a guardar modificado
    }
});

//console.log(mesasEnCP);

for (const [cp, mesas] of mesasEnCP) {
    let censoPersonas = censo.filter((p) => p.cp == cp);
    censoPersonas.forEach((votante) => {
        let aleatorio = Math.floor(Math.random() * mesas.length);
        mesas[aleatorio].censo.push(votante);
        votante.asignadoEnMesa = true;
    });

}

let sumaTotalMesas = 0;
objetosMesas.forEach((mesa) => {
    console.log(mesa.localidad + "-" + mesa.numero + "-" + mesa.censo.length);
    sumaTotalMesas += mesa.censo.length
});

console.log("Personas asignadas a mesas: " + censo.filter((p) => p.asignadoEnMesa == true).length);
console.log("Personas sin asignar a mesa: " + censo.filter((p) => p.asignadoEnMesa == false).length);
console.log("Personas asignadas a mesas sumadas una a una: " + sumaTotalMesas);




//Asignamos los restantes a la mesa más cercana.
censo.filter((p) => p.asignadoEnMesa == false).forEach(
    (votante) => {
        do {
            let digitos = votante.cp.length - 1;
            let mesasSeleccionadas = objetosMesas.filter((mesa) => mesa.cp.slice(0, digitos) == votante.cp.slice(0, digitos));
            if (mesasSeleccionadas.length > 0) {
                let aleatorio = Math.floor(Math.random() * mesasSeleccionadas.length);
                mesasSeleccionadas[aleatorio].censo.push(votante);
                votante.asignadoEnMesa = true;
            } else {
                digitos -= 1;
            }
        } while (digitos > 0);
    });

//console.log(censo.filter((p)=>p.asignadoEnMesa==false));

console.log("Personas asignadas a mesas: " + censo.filter((p) => p.asignadoEnMesa == true).length);
console.log("Personas sin asignar a mesa: " + censo.filter((p) => p.asignadoEnMesa == false).length);



// EMPIEZAN LAS VOTACIONES
const sumaPesos = objetosPartido.reduce((suma, partido) => suma + partido.peso, 0);
console.log("Suma de pesos de partidos: " + sumaPesos);

let mapaPesos = new Map();
for (let i = 0; i < sumaPesos; i++) {
    let contador = 0;
    let entrar = true;
    if (!mapaPesos.has(i)) {
        objetosPartido.forEach((partido) => {
            contador = partido.pesos + contador;
            if (i < contador && entrar) {
                mapaPesos.set(i, partido.siglas);
                entrar = false;
            }
        });
    }
}

console.log(mapaPesos);

objetosMesas.forEach((mesa) => {
    mesa.censo.forEach((votante) => {
        let aleatorio = Math.floor(Math.random() * sumaPesos);
    })
});

