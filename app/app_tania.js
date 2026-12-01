const personas = [];

for (let i = 1; i <= 394744; i++) {
    personas.push(eval("p" + i));
}
//YA TENEMOS LOS OBJETOS PERSONAS EN EL ARRAY personas.

console.log(personas[100].edad + " ---> " + personas[100].esMayor());
