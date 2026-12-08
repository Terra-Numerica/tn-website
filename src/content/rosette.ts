// Rosette thématique Terra Numerica (août 2026).
// Les descriptions courtes des thématiques sont des propositions de copywriting à valider.

export type Theme = { id: string; label: string; pitch: string };
export type Domain = {
  id: string;
  label: string;
  short: string;
  color: string; // anneau domaine
  tint: string; // anneau thématiques
  pitch: string;
  themes: Theme[];
};

export const skills = [
  { label: "Communication", color: "#24A1EB" },
  { label: "Collaboration", color: "#00A19A" },
  { label: "Créativité", color: "#F9BB12" },
  { label: "Esprit critique", color: "#1A182D" },
];

export const domains: Domain[] = [
  {
    id: "maths",
    label: "Mathématiques",
    short: "Maths",
    color: "#3F48A8",
    tint: "#B7BCEB",
    pitch: "Les maths sans (presque) aucun calcul : on joue, on observe, on raisonne.",
    themes: [
      { id: "probability", label: "Probabilités & statistiques", pitch: "Hasard, sondages, paradoxes : apprivoiser l’incertitude." },
      { id: "analysis", label: "Analyse", pitch: "Infinis, limites et courbes, rendus visibles et tangibles." },
      { id: "geometry", label: "Géométrie", pitch: "Pavages, polyèdres et formes impossibles à construire soi-même." },
      { id: "algebra", label: "Algèbre", pitch: "Symétries et structures cachées derrière les puzzles." },
    ],
  },
  {
    id: "algorithms",
    label: "Algorithmes",
    short: "Algos",
    color: "#1477C9",
    tint: "#9FCBF2",
    pitch: "Comprendre comment une machine « réfléchit », souvent sans écran.",
    themes: [
      { id: "quantum-algorithms", label: "Algorithmes quantiques", pitch: "Superposition et intrication expliquées avec des jeux." },
      { id: "complexity", label: "Complexité & jeux combinatoires", pitch: "Pourquoi certains problèmes résistent même aux superordinateurs." },
      { id: "algorithmics", label: "Algorithmique", pitch: "Trier, chercher, optimiser : les recettes du numérique, en grandeur nature." },
      { id: "crypto", label: "Cryptographie", pitch: "De César au chiffrement moderne : créer et casser des codes secrets." },
    ],
  },
  {
    id: "architecture",
    label: "Architecture & systèmes",
    short: "Systèmes",
    color: "#0E8A6A",
    tint: "#97DCC5",
    pitch: "Ouvrir le capot : ce qui se passe vraiment dans un ordinateur et sur Internet.",
    themes: [
      { id: "heritage", label: "Patrimoine informatique", pitch: "Des bouliers aux micro-ordinateurs : l’histoire qui a façonné le numérique." },
      { id: "quantum-computer", label: "Ordinateur quantique", pitch: "À quoi ressemblera l’ordinateur de demain, et pourquoi c’est si difficile." },
      { id: "computer-architecture", label: "Architecture des ordinateurs", pitch: "Construire une machine de Turing, comprendre un processeur." },
      { id: "networks", label: "Réseaux", pitch: "Le voyage d’un message à travers Internet, joué en équipe." },
      { id: "cyber", label: "Cybersécurité", pitch: "Mots de passe, hameçonnage, attaques : les bons réflexes en s’amusant." },
    ],
  },
  {
    id: "ai",
    label: "IA & sciences des données",
    short: "IA & data",
    color: "#4A9E33",
    tint: "#BFE3AE",
    pitch: "L’IA n’est pas magique : on la démonte pour garder la main.",
    themes: [
      { id: "neuro", label: "Neurosciences", pitch: "Cerveau et machine : ce qui les rapproche, ce qui les sépare." },
      { id: "data", label: "Analyse des données", pitch: "Faire parler les données… et repérer quand elles mentent." },
      { id: "nlp", label: "Apprentissage & langage", pitch: "Comment ChatGPT et ses cousins apprennent à écrire." },
    ],
  },
  {
    id: "interdisciplinarity",
    label: "Interdisciplinarité",
    short: "Inter- disciplinarité",
    color: "#E08A0B",
    tint: "#FFD08A",
    pitch: "Le numérique au service de toutes les autres sciences, et de l’art.",
    themes: [
      { id: "art", label: "Art & numérique", pitch: "Créer avec des algorithmes : musique, image, art génératif." },
      { id: "life-sciences", label: "Sciences du vivant & numérique", pitch: "ADN, biodiversité : le calcul au cœur du vivant." },
      { id: "health", label: "Santé & numérique", pitch: "Imagerie, bloc opératoire augmenté : quand l’IA aide les soignants." },
      { id: "space", label: "Spatial & numérique", pitch: "Satellites, trajectoires et images venues de l’espace." },
      { id: "physics", label: "Physique & numérique", pitch: "Simuler le monde réel pour mieux le comprendre." },
    ],
  },
  {
    id: "robotics",
    label: "Robotique & automatique",
    short: "Robotique",
    color: "#D9A000",
    tint: "#F9E08F",
    pitch: "Capteurs, moteurs et code : on construit, on programme, on fait bouger.",
    themes: [
      { id: "robots", label: "Robotique", pitch: "Programmer des robots, du Thymio au robot fabriqué maison." },
      { id: "iot", label: "Internet des objets", pitch: "Ces objets connectés qui nous entourent : comment, pourquoi, à quel prix." },
    ],
  },
  {
    id: "ethics",
    label: "Éthique & usages",
    short: "Éthique",
    color: "#463B66",
    tint: "#C7C0DE",
    pitch: "Penser le numérique qu’on veut : responsable, inclusif, émancipateur.",
    themes: [
      { id: "careers", label: "Emploi & numérique", pitch: "Découvrir les métiers du numérique et casser les clichés." },
      { id: "education", label: "Numérique & éducation", pitch: "Apprendre et enseigner autrement avec le numérique." },
      { id: "sustainable", label: "Numérique responsable & durable", pitch: "L’empreinte écologique du numérique, et comment la réduire." },
      { id: "inclusive", label: "Numérique inclusif", pitch: "Un numérique accessible à toutes et à tous." },
    ],
  },
];

export const sdgs = [
  { n: 4, label: "Éducation de qualité", color: "#C5192D", text: "Une pédagogie active, ludique et gratuite pour tous les âges." },
  { n: 5, label: "Égalité entre les sexes", color: "#FF3A21", text: "Faire naître des vocations chez les filles comme chez les garçons." },
  { n: 10, label: "Inégalités réduites", color: "#DD1367", text: "Aller là où la culture scientifique arrive peu : rural, quartiers prioritaires." },
  { n: 17, label: "Partenariats pour les objectifs", color: "#19486A", text: "Recherche, école, entreprises et collectivités, ensemble." },
];
