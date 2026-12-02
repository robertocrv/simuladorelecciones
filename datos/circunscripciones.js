//hacer array de datos con otro array dentro, eliminir el censo y añadir un codigo de circunscripcion, hacerlo solo de albacete
class Circunscripcion {
  constructor(codigo, nombre, personasAElegir, mesas = []) {
    if (!Array.isArray(mesas)) {
      throw new TypeError("El parámetro 'mesas' debe ser un array de instancias de Mesa.");
    }
    this.codigo = codigo;
    this.nombre = nombre;
    this.personasAElegir = personasAElegir;
    this.mesas = mesas;
  }
}

// Array de arrays: [codigo, nombre, personasAElegir, [mesas]]
const datosCircunscripciones = [
  ["02003", "Albacete", 27, ["Mesa 1-A", "Mesa 1-B"]],
  ["02009", "Almansa", 21, ["Mesa 1-A"]],
  ["02037", "Hellín", 21, ["Mesa 1-A"]],
  ["02081", "Villarrobledo", 21, ["Mesa 1-A"]]
];

const circunscripciones = datosCircunscripciones.map(
  ([codigo, nombre, personasAElegir, mesas]) =>
    new Circunscripcion(codigo, nombre, personasAElegir, mesas)
);