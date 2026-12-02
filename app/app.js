
const objetoPersona = []; 

for (let i = 0; i < personas.length; i++) {
    objetoPersona.push(new Personas(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}


// YA TENEMOS LOS OBJETOS PERSONAS EN EL ARRAY objetosPersona.

// const pers1 = new Persona("Roberto","Ruiz","44","asdfadsf","02002");
// personas.push(pers1);

console.log(objetoPersona);
console.log(personas[0].edad + " --> "+ personas[0].esMayor());


//instancia de objetos partidos

const objetosPartido = [];

for(let i = 0; i<partidos.length; i++){

    let siglas= organizaciones.reduce((acu, organizacion)=> organizacion[1] == partidos[i][2] ? organizacion[0] :  acu);



    let part= new Partido(partidos[i][0],partidos[i][1],partidos[i][2]);
    objetosPartido.push();
}


