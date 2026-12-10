// INSTACION OBJETOS PERSONA --> personas
const objetosPersona = []; 

for (let i = 0; i < personas.length; i++) {
    objetosPersona.push(new Persona(personas[i][0],personas[i][1],personas[i][2],personas[i][3],personas[i][4]));
}

console.log(objetosPersona);
console.log("La persona en la posicion 0 es mayor: "+objetosPersona[0].esMayor())

// INSTANCIO OBJETOS PARTIDOS
//partidos
//organizaciones
const objetosPartido = [];

for(let i=0;i<partidos.length;i++){

    let siglas="";
    for(let j=0;j<organizaciones.length;j++){
        if(organizaciones[j][1].toLowerCase()==partidos[i][2].toLowerCase()){
           siglas=organizaciones[j][0]; 
           break;
        } 
    }

    objetosPartido.push(new Partido(partidos[i][0],partidos[i][1],partidos[i][2],siglas));
}

console.log(objetosPartido);


// CREAR CANDIDATOS Y ASOCIAR A PARTIDOS
// los candidatos estan en el array candidatos

const objetosCandidatos=[];
const contadorPosicion = new Map();

for(let i=0;i<candidatos.length;i++){
    let orden=0;
    if(contadorPosicion.has(candidatos[i][2])){
        orden=contadorPosicion.get(candidatos[i][2]);
        orden+=1;
        contadorPosicion.set(candidatos[i][2],orden)
    }else{
        orden=1;
        contadorPosicion.set(candidatos[i][2],orden)
    }
    let cand = new Candidato(candidatos[i][0],candidatos[i][1],candidatos[i][2],orden)
    objetosCandidatos.push(cand);
}

console.log(objetosCandidatos);


objetosPartido.forEach((p)=>{ 
    let candidatosSeleccionados=objetosCandidatos.filter((c)=>{ return c.siglas==p.siglas });
    console.log(p.siglas,candidatosSeleccionados);
    candidatosSeleccionados.forEach((c)=>{ p.asignarCandidato(c)});
 });



console.log(objetosPartido);

// CREAR CIRCUNCRIPCIONES Y MESAS.
//datosMesas
const objetosMesas=[];

datosMesas.forEach((mesa)=>{ 
    objetosMesas.push(new MesaElectoral(mesa[0],mesa[1],mesa[2])) 
});

console.log(objetosMesas);


// GENERAR CENSO

const censo = objetosPersona.filter((p)=>p.esMayor());
console.log("-------------INICIO SIMULACIÓN ---------------");
console.log("Personas Total: "+objetosPersona.length);
console.log("Censo Total (Mayores de 18 años): "+censo.length);



