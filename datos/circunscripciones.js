//hacer array de datos con otro array dentro, eliminir el censo, hacerlo solo de albacete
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
  ["02001", "Abengibre", 7, ["Mesa 1-A"]],
  ["02002", "Alatoz", 7, ["Mesa 1-A"]],
  ["02003", "Albacete", 27, ["Mesa 1-A", "Mesa 1-B"]],
  ["02004", "Albatana", 7, ["Mesa 1-A"]],
  ["02005", "Alborea", 7, ["Mesa 1-A"]],
  ["02006", "Alcadozo", 7, ["Mesa 1-A"]],
  ["02007", "Alcalá del Júcar", 9, ["Mesa 1-A"]],
  ["02008", "Alcaraz", 9, ["Mesa 1-A"]],
  ["02009", "Almansa", 21, ["Mesa 1-A"]],
  ["02010", "Alpera", 11, ["Mesa 1-A"]],
  ["02011", "Ayna", 7, ["Mesa 1-A"]],
  ["02012", "Balazote", 11, ["Mesa 1-A"]],
  ["02013", "El Ballestero", 7, ["Mesa 1-A"]],
  ["02014", "Balsa de Ves", 5, ["Mesa 1-A"]],
  ["02015", "Barrax", 9, ["Mesa 1-A"]],
  ["02016", "Bienservida", 7, ["Mesa 1-A"]],
  ["02017", "Bogarra", 7, ["Mesa 1-A"]],
  ["02018", "Bonete", 9, ["Mesa 1-A"]],
  ["02019", "El Bonillo", 11, ["Mesa 1-A"]],
  ["02020", "Carcelén", 7, ["Mesa 1-A"]],
  ["02021", "Casas de Juan Núñez", 9, ["Mesa 1-A"]],
  ["02022", "Casas de Lázaro", 7, ["Mesa 1-A"]],
  ["02023", "Casas de Ves", 7, ["Mesa 1-A"]],
  ["02024", "Casas-Ibáñez", 11, ["Mesa 1-A"]],
  ["02025", "Caudete", 17, ["Mesa 1-A"]],
  ["02026", "Cenizate", 9, ["Mesa 1-A"]],
  ["02027", "Chinchilla de Monte-Aragón", 11, ["Mesa 1-A"]],
  ["02028", "Corral-Rubio", 7, ["Mesa 1-A"]],
  ["02029", "Cotillas", 5, ["Mesa 1-A"]],
  ["02030", "Elche de la Sierra", 11, ["Mesa 1-A"]],
  ["02031", "Férez", 7, ["Mesa 1-A"]],
  ["02032", "Fuensanta", 7, ["Mesa 1-A"]],
  ["02033", "Fuente-Álamo", 11, ["Mesa 1-A"]],
  ["02034", "Fuentealbilla", 9, ["Mesa 1-A"]],
  ["02035", "La Gineta", 11, ["Mesa 1-A"]],
  ["02036", "Golosalvo", 3, ["Mesa 1-A"]],
  ["02037", "Hellín", 21, ["Mesa 1-A"]],
  ["02038", "La Herrera", 7, ["Mesa 1-A"]],
  ["02039", "Higueruela", 9, ["Mesa 1-A"]],
  ["02040", "Hoya-Gonzalo", 7, ["Mesa 1-A"]],
  ["02041", "Jorquera", 7, ["Mesa 1-A"]],
  ["02042", "Letur", 7, ["Mesa 1-A"]],
  ["02043", "Lezuza", 9, ["Mesa 1-A"]],
  ["02044", "Liétor", 9, ["Mesa 1-A"]],
  ["02045", "Madrigueras", 11, ["Mesa 1-A"]],
  ["02046", "Mahora", 9, ["Mesa 1-A"]],
  ["02047", "Masegoso", 5, ["Mesa 1-A"]],
  ["02048", "Minaya", 9, ["Mesa 1-A"]],
  ["02049", "Molinicos", 7, ["Mesa 1-A"]],
  ["02050", "Montalvos", 3, ["Mesa 1-A"]],
  ["02051", "Montealegre del Castillo", 11, ["Mesa 1-A"]],
  ["02052", "Motilleja", 7, ["Mesa 1-A"]],
  ["02053", "Munera", 11, ["Mesa 1-A"]],
  ["02054", "Navas de Jorquera", 7, ["Mesa 1-A"]],
  ["02055", "Nerpio", 9, ["Mesa 1-A"]],
  ["02056", "Ontur", 9, ["Mesa 1-A"]],
  ["02057", "Ossa de Montiel", 11, ["Mesa 1-A"]],
  ["02058", "Paterna del Madera", 7, ["Mesa 1-A"]],
  ["02059", "Peñas de San Pedro", 9, ["Mesa 1-A"]],
  ["02060", "Peñascosa", 7, ["Mesa 1-A"]],
  ["02061", "Pétrola", 7, ["Mesa 1-A"]],
  ["02062", "Povedilla", 7, ["Mesa 1-A"]],
  ["02063", "Pozo-Lorente", 7, ["Mesa 1-A"]],
  ["02064", "Pozohondo", 9, ["Mesa 1-A"]],
  ["02065", "Pozuelo", 7, ["Mesa 1-A"]],
  ["02066", "La Recueja", 5, ["Mesa 1-A"]],
  ["02067", "Riópar", 9, ["Mesa 1-A"]],
  ["02068", "Robledo", 7, ["Mesa 1-A"]],
  ["02069", "La Roda", 17, ["Mesa 1-A"]],
  ["02070", "Salobre", 7, ["Mesa 1-A"]],
  ["02071", "San Pedro", 9, ["Mesa 1-A"]],
  ["02072", "Socovos", 9, ["Mesa 1-A"]],
  ["02073", "Tarazona de la Mancha", 13, ["Mesa 1-A"]],
  ["02074", "Tobarra", 13, ["Mesa 1-A"]],
  ["02075", "Valdeganga", 9, ["Mesa 1-A"]],
  ["02076", "Vianos", 7, ["Mesa 1-A"]],
  ["02077", "Villa de Ves", 3, ["Mesa 1-A"]],
  ["02078", "Villalgordo del Júcar", 9, ["Mesa 1-A"]],
  ["02079", "Villamalea", 11, ["Mesa 1-A"]],
  ["02080", "Villapalacios", 7, ["Mesa 1-A"]],
  ["02081", "Villarrobledo", 21, ["Mesa 1-A"]],
  ["02082", "Villatoya", 5, ["Mesa 1-A"]],
  ["02083", "Villavaliente", 5, ["Mesa 1-A"]],
  ["02084", "Villaverde de Guadalimar", 7, ["Mesa 1-A"]],
  ["02085", "Viveros", 7, ["Mesa 1-A"]],
  ["02086", "Yeste", 11, ["Mesa 1-A"]],
  ["02901", "Pozo Cañada", 11, ["Mesa 1-A"]]
];

const circunscripciones = datosCircunscripciones.map(
  ([codigo, nombre, personasAElegir, mesas]) =>
    new Circunscripcion(codigo, nombre, personasAElegir, mesas)
);