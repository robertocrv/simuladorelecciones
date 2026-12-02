// Listado de principales partidos y coaliciones en España (según datos de la JEC / Congreso)

// --- Más representados
[
  ["PP", "Partido Popular"],
  ["PSOE", "Partido Socialista Obrero Español"],
  ["VOX", "Vox"],
  ["SUMAR", "Movimiento Sumar"],
  ["PODEMOS", "Podemos"],
  ["IU", "Izquierda Unida"],
  ["PACMA", "Partido Animalista Con el Medio Ambiente"],
  ["CS", "Ciudadanos - Partido de la Ciudadanía"],
  ["SALF", "Se Acabó La Fiesta"],
  ["FO", "Frente Obrero"],
  ["RECORTES CERO", "Recortes Cero"],
  ["PCTE", "Partido Comunista de los Trabajadores de España"],
  ["PUM+J", "Por Un Mundo Más Justo"],
  ["FE de las JONS", "Falange Española de las JONS"],
  ["ESCAÑOS EN BLANCO", "Escaños en Blanco para dejar escaños vacíos"],

  // --- Menos representados
  ["ERC", "Esquerra Republicana de Catalunya"],
  ["JUNTS", "Junts per Catalunya"],
  ["EH BILDU", "Euskal Herria Bildu"],
  ["EAJ-PNV", "Euzko Alderdi Jeltzalea - Partido Nacionalista Vasco"],
  ["BNG", "Bloque Nacionalista Galego"],
  ["CCa", "Coalición Canaria"],
  ["UPN", "Unión del Pueblo Navarro"],
  ["COMPROMÍS", "Coalició Compromís"],
  ["MÁS MADRID", "Más Madrid"],
  ["COMUNS", "Catalunya en Comú"],
  ["CUP", "Candidatura d'Unitat Popular"],
  ["TERUEL EXISTE", "Teruel Existe"],
  ["SORIA ¡YA!", "Soria ¡Ya!"],
  ["PRC", "Partido Regionalista de Cantabria"],
  ["NC-BC", "Nueva Canarias - Bloque Canarista"],
  ["PAR", "Partido Aragonés"],
  ["CHA", "Chunta Aragonesista"],
  ["MÉS", "Més per Mallorca"],
  ["GBai", "Geroa Bai"],
  ["UPL", "Unión del Pueblo Leonés"],
  ["XAV", "Por Ávila"],
  ["ADELANTE ANDALUCÍA", "Adelante Andalucía"],
  ["ANDALUCÍA POR SÍ", "Andalucía Por Sí"],
  ["FORO", "Foro Asturias"],
  ["EV", "Existe - Coalición Existe"],
];

// Objeto map con la clave sigla valor objeto organizacion
const mapaOrganizaciones = new Map();

listaPartidos.forEach((partido) => {
  mapaOrganizaciones.set(partido.siglas, partido);
});
