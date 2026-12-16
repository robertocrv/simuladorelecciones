// Instancia de la clase Persona 
// INSTACION OBJETOS PERSONA --> personas
const objetosPersona = []; 

for (let i = 0; i < personas.length; i++) {
    objetosPersona.push(new Persona(personas[i][0],personas[i][1],personas[i][2],personas[i][3],personas[i][4]));
    
}

console.log(objetosPersona[0]);
console.log("La persona en la posicion 0 es mayor: "+objetosPersona[0].esMayorDeEdad())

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


// Creación de objetos Candidato
const objetosCandidato = [];

const contadorPosicion =new Map();

for (let i = 0; i < candidatos.length; i++) {
  let orden=0;
  if(contadorPosicion.has(candidatos[i][2])){
      orden= contadorPosicion.get(candidatos[i][2])+1;
      contadorPosicion.set(candidatos[i][2],orden);
    }else{
      orden=1;
      contadorPosicion.set(candidatos[i][2],orden);

    }

    let candidato = new Candidato(candidatos[i][0], candidatos[i][1], candidatos[i][2],orden);
    objetosCandidato.push(candidato);
}
console.log(objetosCandidato);

objetosPartido.forEach((p)=>{
  let candidatosFiltrados = objetosCandidato.filter((c)=>{return p.siglas==c.siglas});
  candidatosFiltrados.forEach((c)=>{
    p.asignarCandidato(c);
  });

});

console.log(objetosPartido)

// Mesas
// datosMesas
const objetosMesas=[];

mesas.forEach((m,i)=>{
  objetosMesas.push(new Mesa(m[0],m[1],m[2],m[2]));
})
console.log(objetosMesas);

// generar censo 
const censo = objetosPersona.filter((p)=>p.esMayorDeEdad());
console.log("------ Censo ------");
console.log("Personas mayores de edad: "+censo.length);
console.log("Censo total: "+objetosPersona.length );

// Asignamos el censo a las mesas 
//    No funciona  
//        objetosMesas.forEach((mesa)=>{
//          mesa.censo = censo.filter((p)=>p.cp==mesa.cp);
//          mesa.censo.forEach((p)=>{
//            p.mesaAsignada=true;
//          });
//        });

// Detectar mesas por cp 
 const mesasEnCP = new Map();
 objetosMesas.forEach((mesa)=>{
  if(!mesasEnCP.has(mesa.cp)){
    mesasEnCP.set(mesa.cp,[mesa]);
  }else{
    let mismesas=mesasEnCP.get(mesa.cp);  // recupero el cp de mesa
    mismesas.push(mesa);                  // lo modifico
    mesasEnCP.set(mesa.cp,mismesas);      // lo guardo
  }
 });

 console.log(mesasEnCP);
 

 for (const [cp,mesas] of mesasEnCP){
  let censoMesas= censo.filter((p)=>p.cp==cp);
  censoMesas.forEach((votante) =>{
    let aleatorio = Math.floor(Math.random()*mesas.length);
    mesas[aleatorio].censo.push(votante);
    votante.mesaAsignada=true;
  });
 }

 //let sumaMesas=0;
 //objetosMesas.forEach((mesa)=>{
 //  console.log(mesa.localidad+" - "+mesa.id+" - "+mesa.censo.length  );
 //   sumaMesas+=mesa.censo.length
 //});

console.log("Personas asignadas a mesas: "+ censo.filter((p)=>p.mesaAsignada==true).length);
console.log("Personas asignadas a mesas: "+ censo.filter((p)=>p.mesaAsignada==false).length);
