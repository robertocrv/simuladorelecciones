//INSTANCIAS OBJETOS PERSONA --> personas
const objetosPersona = [];

for (let i = 0; i < personas.length; i++) {
    objetosPersona.push(new Persona(personas[i][0], personas[i][1], personas[i][2], personas[i][3], personas[i][4]));
}

console.log(objetosPersona);
console.log("La persona en la posición 0 es mayor de edad: " + objetosPersona[0].esMayor());

//INSTANCIO OBJETOS PARTIDO
const objetosPatido=[];

for(let i=0; i<partidos.length; i++){
    //let siglas = organizaciones.reduce((ant, organizacion)=>organizacion[1].toLowerCase()==partidos[i][2].toLowerCase() ? organizacion[0] : ant,"");
    let siglas = "";
    for(let j=0; j<organizaciones.lenght; j++){
        if(organizacion[j][1].toLowerCase==partidos[i][2].toLowerCase()){
            siglas=organizaciones[j][0];
            break;
        }
    }
    objetosPatido.push(new Partido(partidos[i][0], partidos[i][1], partidos[i][2], siglas));
}

console.log(objetosPatido);