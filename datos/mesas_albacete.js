// Mesas electorales de la provincia de Albacete - Elecciones Generales 29/11/2026
// 87 municipios, 527 mesas (fuente: BOP Albacete, 12/10/2026)

class Mesa {
  constructor(id, municipio, numeroMesa) {
    this.id = id;                 // número global de la mesa (1-527)
    this.municipio = municipio;   // nombre del municipio
    this.numeroMesa = numeroMesa; // número de la mesa dentro de su municipio
  }
}

// Número de mesas de cada municipio
const municipios = [
  { nombre: "Abengibre", mesas: 1 },
  { nombre: "Alatoz", mesas: 1 },
  { nombre: "Albacete", mesas: 227 },
  { nombre: "Albatana", mesas: 1 },
  { nombre: "Alborea", mesas: 1 },
  { nombre: "Alcadozo", mesas: 1 },
  { nombre: "Alcalá del Júcar", mesas: 2 },
  { nombre: "Alcaraz", mesas: 2 },
  { nombre: "Almansa", mesas: 30 },
  { nombre: "Alpera", mesas: 3 },
  { nombre: "Ayna", mesas: 1 },
  { nombre: "Balazote", mesas: 4 },
  { nombre: "El Ballestero", mesas: 1 },
  { nombre: "Balsa de Ves", mesas: 1 },
  { nombre: "Barrax", mesas: 2 },
  { nombre: "Bienservida", mesas: 1 },
  { nombre: "Bogarra", mesas: 1 },
  { nombre: "Bonete", mesas: 1 },
  { nombre: "El Bonillo", mesas: 4 },
  { nombre: "Carcelén", mesas: 1 },
  { nombre: "Casas de Juan Núñez", mesas: 2 },
  { nombre: "Casas de Lázaro", mesas: 1 },
  { nombre: "Casas de Ves", mesas: 1 },
  { nombre: "Casas-Ibáñez", mesas: 5 },
  { nombre: "Caudete", mesas: 12 },
  { nombre: "Cenizate", mesas: 1 },
  { nombre: "Chinchilla de Monte-Aragón", mesas: 7 },
  { nombre: "Corral-Rubio", mesas: 1 },
  { nombre: "Cotillas", mesas: 1 },
  { nombre: "Elche de la Sierra", mesas: 5 },
  { nombre: "Férez", mesas: 1 },
  { nombre: "Fuensanta", mesas: 1 },
  { nombre: "Fuente-Álamo", mesas: 3 },
  { nombre: "Fuentealbilla", mesas: 2 },
  { nombre: "La Gineta", mesas: 4 },
  { nombre: "Golosalvo", mesas: 1 },
  { nombre: "Hellín", mesas: 37 },
  { nombre: "La Herrera", mesas: 1 },
  { nombre: "Higueruela", mesas: 2 },
  { nombre: "Hoya-Gonzalo", mesas: 1 },
  { nombre: "Jorquera", mesas: 1 },
  { nombre: "Letur", mesas: 1 },
  { nombre: "Lezuza", mesas: 2 },
  { nombre: "Liétor", mesas: 2 },
  { nombre: "Madrigueras", mesas: 6 },
  { nombre: "Mahora", mesas: 2 },
  { nombre: "Masegoso", mesas: 1 },
  { nombre: "Minaya", mesas: 2 },
  { nombre: "Molinicos", mesas: 2 },
  { nombre: "Montalvos", mesas: 1 },
  { nombre: "Montealegre del Castillo", mesas: 3 },
  { nombre: "Motilleja", mesas: 1 },
  { nombre: "Munera", mesas: 6 },
  { nombre: "Navas de Jorquera", mesas: 1 },
  { nombre: "Nerpio", mesas: 3 },
  { nombre: "Ontur", mesas: 3 },
  { nombre: "Ossa de Montiel", mesas: 4 },
  { nombre: "Paterna del Madera", mesas: 1 },
  { nombre: "Peñas de San Pedro", mesas: 2 },
  { nombre: "Peñascosa", mesas: 1 },
  { nombre: "Pétrola", mesas: 1 },
  { nombre: "Povedilla", mesas: 1 },
  { nombre: "Pozo Cañada", mesas: 4 },
  { nombre: "Pozohondo", mesas: 3 },
  { nombre: "Pozo-Lorente", mesas: 1 },
  { nombre: "Pozuelo", mesas: 1 },
  { nombre: "La Recueja", mesas: 1 },
  { nombre: "Riópar", mesas: 2 },
  { nombre: "Robledo", mesas: 1 },
  { nombre: "La Roda", mesas: 18 },
  { nombre: "Salobre", mesas: 1 },
  { nombre: "San Pedro", mesas: 2 },
  { nombre: "Socovos", mesas: 2 },
  { nombre: "Tarazona de la Mancha", mesas: 9 },
  { nombre: "Tobarra", mesas: 11 },
  { nombre: "Valdeganga", mesas: 3 },
  { nombre: "Vianos", mesas: 1 },
  { nombre: "Villa de Ves", mesas: 1 },
  { nombre: "Villalgordo del Júcar", mesas: 2 },
  { nombre: "Villamalea", mesas: 4 },
  { nombre: "Villapalacios", mesas: 1 },
  { nombre: "Villarrobledo", mesas: 28 },
  { nombre: "Villatoya", mesas: 1 },
  { nombre: "Villavaliente", mesas: 1 },
  { nombre: "Villaverde de Guadalimar", mesas: 1 },
  { nombre: "Viveros", mesas: 1 },
  { nombre: "Yeste", mesas: 5 },
];

// Creamos todas las mesas con un bucle
const mesas = [];
let id = 1;

for (const municipio of municipios) {
  for (let numero = 1; numero <= municipio.mesas; numero++) {
    mesas.push(new Mesa(id, municipio.nombre, numero));
    id++;
  }
}

console.log(`Total de mesas: ${mesas.length}`); // 527