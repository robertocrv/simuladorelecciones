
const personas = []; 

for (let i = 1; i <= 9999; i++) {
    personas.push(eval("p" + i));
}


// YA TENEMOS LOS OBJETOS PERSONAS EN EL ARRAY personas.

// const pers1 = new Persona("Sebas","Nuñez","21","77636092Y","02400");

console.log(personas);
console.log(personas[0].edad + " --> "+ personas[0].esMayorDeEdad());



