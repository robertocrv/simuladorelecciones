
const personas = []; 

for (let i = 1; i <= 10000; i++) {
    personas.push(eval("p" + i));
}


// YA TENEMOS LOS OBJETOS PERSONAS EN EL ARRAY personas.

// const pers1 = new Persona("Roberto","Ruiz","44","asdfadsf","02002");
// personas.push(pers1);

console.log(personas);
console.log(personas[0].edad + " --> "+ personas[0].esMayor());



