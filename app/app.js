// INSTACION OBJETOS PERSONA --> PERSONAS
const objPersona = []; 

for (let i = 0; i < personas.length; i++) {
    objPersona.push(new Persona(personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}

console.log(objPersona);

console.log("La persona en la posición 0 es mayor: " + objPersona[0].esMayor());

//Partidos
const objPartido = [];

for(let i = 0; i< partidos.length; i++){
    
    let siglas = "";

    for(let j = 0; j< organizaciones.length; j++){
        if(organizaciones[j][1].toLowerCase() == partidos[i][2].toLowerCase()){
            siglas = organizaciones[j][0];
            break;
        }
    }
    
    let part = new Partido(partidos[i][0], partidos[i][1], partidos[i][2], partidos[i][3]);
    objPartido.push(part);
}

console.log(objPartido);