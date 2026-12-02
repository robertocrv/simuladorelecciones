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

    //let siglas=organizaciones.reduce((acu,organizacion)=>organizacion[1].toLowerCase()==partidos[i][2].toLowerCase() ? organizacon[0] : acu ,"");

    let siglas="";
    for(let j=0;j<organizaciones.length;j++){
        if(organizaciones[j][1].toLowerCase()==partidos[i][2].toLowerCase()){
           siglas=organizaciones[j][0]; 
           break;
        } 
    }
    
    let part=new Partido(partidos[i][0],partidos[i][1],partidos[i][2],siglas);
    objetosPartido.push(part);
}

console.log(objetosPartido);

