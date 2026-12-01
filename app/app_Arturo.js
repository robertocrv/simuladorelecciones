<<<<<<< HEAD
class Persona{

    constructor(nombre, apellidos, edad, dni, cp){
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.dni = dni;
        this.cp = cp;
    };

    esMayor(){
        if(this.edad >= 18){
            return true;
        }else{
            return false;
        };
    };

    esMenor(){
        if(this.edad < 18){
            return true;
        }else{
            return false;
        };
    };
}
=======
const personas = [];

for (let i = 1; i <= 394744; i++) {
    personas.push(eval("p" + i));
}

console.log(personas[100].esMayor());
>>>>>>> c89ba35cb1da9848bee45b4ce945cee297a3cf99
