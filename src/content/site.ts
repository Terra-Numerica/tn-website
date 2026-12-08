// Contenu central du site Terra Numerica.
// Source : terra-numerica.org (novembre 2026), réécrit pour le grand public.

export const site = {
  name: "Terra Numerica",
  tagline: "Les sciences du numérique à portée de main",
  email: "contact@terra-numerica.org",
  address: {
    place: "Terra Numerica Sophia",
    street: "18 rue Frédéric Mistral",
    city: "06560 Valbonne",
    region: "Sophia Antipolis · Région Sud",
    mapsUrl:
      "https://www.openstreetmap.org/search?query=18%20rue%20Fr%C3%A9d%C3%A9ric%20Mistral%2006560%20Valbonne",
  },
  newsletterUrl:
    "https://evento.renater.fr/survey/inscription-liste-de-diffusion-terra-numerica-2026-2027-co2myoyr",
  portalUrl: "https://portail.terra-numerica.org/",
  gamesUrl: "https://portail.terra-numerica.org/games",
  socials: [
    { name: "LinkedIn", url: "https://fr.linkedin.com/company/terra-numerica" },
    { name: "Instagram", url: "https://www.instagram.com/terranumerica" },
    { name: "YouTube", url: "https://www.youtube.com/channel/UCWYouN1klJaJy2IUFg5vFGQ" },
    { name: "Facebook", url: "https://www.facebook.com/TerraNumerica/" },
    { name: "Bluesky", url: "https://bsky.app/profile/terra-numerica.bsky.social" },
    { name: "Mastodon", url: "https://mastodon.social/@TerraNumerica" },
  ],
  award:
    "Prix Gilles Dowek 2026 de la médiation en informatique — Société informatique de France, avec Inria et le CNRS",
  heroVideoId: "4idsHKI4dDQ",
};

// Arborescence calquée sur terra-numerica.org (menu relevé le 28 novembre 2026).
export const nav = [
  {
    label: "Terra Numerica",
    items: [
      { label: "Bienvenue à Terra Numerica", href: "/le-projet", desc: "Mission, objectifs et valeurs" },
      { label: "Ressources ludiques", href: "/ressources", desc: "Portail, jeux en ligne, rosace des ateliers" },
      { label: "Espaces de Culture Numérique", href: "/espaces", desc: "Terra Numerica Sophia et les Espaces Partenaires" },
      { label: "Terra Numerica en chiffres", href: "/terra-numerica-en-chiffres", desc: "172 000 personnes, 288 lieux d’action" },
    ],
  },
  {
    label: "Le collectif",
    items: [
      { label: "Le collectif", href: "/le-collectif", desc: "Rejoindre l’aventure, liste de diffusion" },
      { label: "Les membres passionné(e)s", href: "/envie-de-vous-impliquer", desc: "Une centaine de membres" },
      { label: "Lab Créativité Terra Numerica", href: "/lab-terra-numerica", desc: "Les groupes de travail thématiques" },
      { label: "L’équipe de coordination", href: "/coordination", desc: "Celles et ceux qui font tourner le projet" },
      { label: "Partenaires et financeurs", href: "/partenaires", desc: "Une cinquantaine de structures engagées" },
      { label: "Offres d’emploi", href: "/offre", desc: "CDD, apprentissage, candidatures spontanées" },
    ],
  },
  {
    label: "Nos offres",
    items: [
      { label: "Toutes nos offres", href: "/offre-terra-numerica", desc: "Pour tous les publics et tous les niveaux" },
      { label: "Scolaires & jeunes", href: "/scolaires", desc: "Modules Déclic, Exploratoire, Expédition, stages" },
      { label: "Professionnels", href: "/visite-decouverte-et-team-building", desc: "Team building, formations éducation et médiation" },
      { label: "Grand public", href: "/offre-grand-public", desc: "Chaque 1er samedi du mois, Terra Numerica Connect" },
    ],
  },
  { label: "Agenda 2026-2027", href: "/agenda" },
  {
    label: "Médias & contact",
    items: [
      { label: "Médias", href: "/medias", desc: "Toutes nos publications et nos réseaux" },
      { label: "La lettre Terra Numerica", href: "/la-lettre-de-terra-numerica", desc: "Les lettres d’information depuis 2020" },
      { label: "Articles sur Terra Numerica", href: "/presse", desc: "La revue de presse, de 2018 à aujourd’hui" },
      { label: "Reportages TV", href: "/reportages-tv", desc: "Terra Numerica à la télévision" },
      { label: "Vidéothèque", href: "/videotheque", desc: "Nos actions marquantes en vidéo" },
      { label: "Contact et mentions légales", href: "/contact", desc: "Une question ? Une demande ?" },
    ],
  },
] as const;

export const stats = [
  { value: 172000, suffix: "+", label: "personnes initiées au numérique depuis 2018" },
  { value: 288, suffix: "", label: "lieux d’action en Région Sud et au-delà" },
  { value: 50, suffix: "", label: "partenaires et financeurs engagés" },
  { value: 100, suffix: "", label: "membres passionné·es : chercheurs, profs, médiateurs" },
];

export const founders = ["CNRS", "Inria", "Université Côte d’Azur"];

export const partners = [
  "CNRS",
  "Inria",
  "Université Côte d’Azur",
  "Éducation nationale",
  "Région Sud",
  "Ville de Valbonne Sophia Antipolis",
  "Banque des Territoires",
  "Orange",
  "Airbus",
  "Thales",
  "SAP Labs France",
  "Telecom Valley",
  "Les Petits Débrouillards",
  "EUR DS4H",
  "3IA Côte d’Azur",
  "Laboratoire I3S",
  "Fondation Blaise Pascal",
  "Inspé de Nice",
  "Réseau Canopé",
  "CASA",
  "Norsys",
  "Kyndryl",
  "Animath",
  "PrimaSTEM",
];

export const themes = [
  "Intelligence artificielle",
  "Robotique",
  "Cybersécurité",
  "Algorithmes",
  "Quantique",
  "Magie & maths",
  "Jeux",
  "Réseaux",
  "Art & numérique",
  "Neurosciences",
  "Numérique & environnement",
  "Numérique responsable",
  "Santé & numérique",
  "Spatial",
  "Géosciences",
  "Architecture des ordinateurs",
  "Pavages & géométrie",
  "Probabilités",
  "Patrimoine informatique",
  "Ville & numérique",
  "Société & numérique",
  "Physique & numérique",
  "Emploi & numérique",
  "Jeux en ligne",
];

export const values = [
  { title: "Créativité", text: "On invente des ateliers qui n’existent nulle part ailleurs." },
  { title: "Engagement", text: "Des chercheurs et des profs qui donnent de leur temps, toute l’année." },
  { title: "Partage", text: "Nos ressources sont libres, gratuites et réutilisables." },
  { title: "Inclusion", text: "Filles et garçons, villes et villages : la science est pour tout le monde." },
];

export const objectives = [
  {
    title: "Comprendre pour ne plus subir",
    text: "Éveiller la curiosité, montrer comment fonctionnent les technologies du quotidien et donner à chacun les clés pour s’en emparer.",
  },
  {
    title: "Ouvrir le débat",
    text: "Expliquer les dernières recherches et leurs impacts : écologiques, éthiques, économiques, sociaux. Pour se forger son propre avis.",
  },
  {
    title: "Faire naître des vocations",
    text: "Casser les clichés, réconcilier les élèves fâchés avec les sciences, donner envie aux filles comme aux garçons.",
  },
  {
    title: "Embarquer tout le monde",
    text: "Faire participer le grand public à la science, pour que chacun puisse peser sur les innovations de demain.",
  },
];

export type Audience = {
  id: string;
  label: string;
  title: string;
  promise: string;
  points: string[];
  cta: { label: string; href: string };
};

export const audiences: Audience[] = [
  {
    id: "ecoles",
    label: "Écoles & jeunes",
    title: "La sortie scolaire dont vos élèves vont parler toute l’année",
    promise:
      "De la maternelle au supérieur, nos médiateurs adaptent chaque parcours au niveau de la classe et à vos thèmes : IA, robots, algorithmes, cybersécurité…",
    points: [
      "Visite découverte de 2 h, en demi-groupes",
      "Projet accompagné toute l’année (éligible APERLA, Cordées de la réussite)",
      "Stages de 3e et de 2nde avec Inria, le CNRS et des entreprises",
      "Chez nous à Sophia ou directement dans votre établissement",
    ],
    cta: { label: "Découvrir l’offre scolaire", href: "/scolaires" },
  },
  {
    id: "familles",
    label: "Familles & curieux",
    title: "Un samedi par mois, le numérique se vit en famille",
    promise:
      "Chaque premier samedi du mois, 500 m² d’ateliers à manipuler, de robots à programmer et d’énigmes à résoudre. Dès 7 ans, et les parents adorent aussi.",
    points: [
      "Un thème différent chaque mois : magie, robotique, art, IA…",
      "Créneaux 14 h–16 h et 16 h–18 h, sur inscription",
      "Terra Numerica Connect : rencontres et débats avec des chercheurs",
      "Ateliers « Robotiner en famille » pour les 6–12 ans",
    ],
    cta: { label: "Voir les prochaines dates", href: "/agenda" },
  },
  {
    id: "entreprises",
    label: "Entreprises",
    title: "Un team building qui démystifie l’IA (pour de vrai)",
    promise:
      "Une demi-journée ou une journée d’ateliers ludiques et de conférences interactives, au contact de la recherche. Vos équipes repartent soudées et éclairées.",
    points: [
      "Parcours sur mesure intégrés à votre programme",
      "Privatisation de nos espaces pour vos séminaires",
      "Sensibilisation à l’IA et à l’accompagnement au changement",
      "Partenariats et stages de 2nde avec vos équipes",
    ],
    cta: { label: "Organiser un événement", href: "/visite-decouverte-et-team-building" },
  },
  {
    id: "enseignants",
    label: "Enseignants & médiateurs",
    title: "Repartez avec des activités prêtes à faire en classe",
    promise:
      "Formations pour enseignants, bibliothécaires, animateurs : informatique débranchée, IA, robotique. Et des centaines de ressources libres de droits.",
    points: [
      "Formations académiques (primaire, secondaire, Inspé)",
      "Manuel Galéjade : maths et informatique sans calcul",
      "Portail de ressources et de jeux en ligne gratuits",
      "Réseau de 26 Espaces Partenaires dans la région",
    ],
    cta: { label: "Voir les formations", href: "/visite-decouverte-et-team-building#formations" },
  },
];

export type AgendaEvent = {
  date: string; // ISO date de début
  label: string; // affichage
  title: string;
  place?: string;
  audience: "Grand public" | "Scolaires" | "Pros" | "Tous";
  note?: string;
};

export type AgendaMonth = { month: string; theme?: string; events: AgendaEvent[] };

export const agenda: AgendaMonth[] = [
  {
    month: "Septembre 2026",
    theme: "Il était une fois le numérique",
    events: [
      { date: "2026-09-05", label: "Sam. 5 sept. · 14h–18h", title: "Samedi spécial « Il était une fois le numérique »", place: "Terra Numerica Sophia", audience: "Grand public" },
      { date: "2026-09-18", label: "Ven. 18 sept. · 18h–21h", title: "Soirée spéciale Journées européennes du patrimoine", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
  {
    month: "Octobre 2026",
    theme: "Saveurs savantes",
    events: [
      { date: "2026-10-02", label: "2 et 3 oct.", title: "Village des sciences du numérique « Saveurs savantes »", place: "Terra Numerica Sophia", audience: "Tous" },
      { date: "2026-10-02", label: "Du 2 au 12 oct.", title: "Fête de la science en Région Sud", place: "Région Sud", audience: "Tous" },
    ],
  },
  {
    month: "Novembre 2026",
    theme: "Numérique & industrie",
    events: [
      { date: "2026-11-05", label: "Jeu. 5 nov. · 9h30–16h30", title: "Salon Talent In Tech 2026", audience: "Pros" },
      { date: "2026-11-07", label: "Sam. 7 nov. · 14h–18h", title: "Samedi spécial Numérique & Industrie", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
  {
    month: "Décembre 2026",
    theme: "Magie",
    events: [
      { date: "2026-12-04", label: "Ven. 4 déc. · 18h30", title: "Conférence « Vers l’infini et au-delà ! »", place: "Médiathèque de Saint-Cézaire-sur-Siagne", audience: "Grand public" },
      { date: "2026-12-05", label: "Sam. 5 déc. · 14h–18h", title: "Vivez l’expérience du numérique : spéciale Magie", place: "Terra Numerica Sophia", audience: "Grand public", note: "Dès 7 ans. Inscription par e-mail (nom et prénom de chaque participant)." },
      { date: "2026-12-14", label: "Du 14 au 18 déc.", title: "Stage de 3e (complet)", place: "Terra Numerica Sophia & centre Inria", audience: "Scolaires" },
      { date: "2026-12-18", label: "Ven. 18 déc.", title: "Spectacle « Abracadabra, le numérique en scène ! »", place: "Terra Numerica Sophia", audience: "Grand public", note: "Dès 8 ans. Inscription par e-mail." },
    ],
  },
  {
    month: "Janvier 2027",
    theme: "Orientation & numérique",
    events: [
      { date: "2027-01-09", label: "Sam. 9 janv. · 14h–18h", title: "Spéciale Orientation & Numérique", place: "Terra Numerica Sophia", audience: "Grand public" },
      { date: "2027-01-11", label: "Du 11 au 15 janv.", title: "Semaine du numérique et des sciences informatiques", place: "Marseille", audience: "Scolaires" },
    ],
  },
  {
    month: "Février 2027",
    theme: "Citoyenneté & numérique",
    events: [
      { date: "2027-02-06", label: "Sam. 6 févr. · 14h–18h", title: "Spéciale Citoyenneté & Numérique", place: "Terra Numerica Sophia", audience: "Grand public" },
      { date: "2027-02-15", label: "Du 15 au 19 févr.", title: "Stage de 3e", place: "Terra Numerica Sophia", audience: "Scolaires" },
    ],
  },
  {
    month: "Mars 2027",
    theme: "Le numérique au féminin",
    events: [
      { date: "2027-03-06", label: "Sam. 6 mars · 14h–18h", title: "Spéciale « Le numérique au féminin »", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
  {
    month: "Avril 2027",
    theme: "Art & numérique",
    events: [
      { date: "2027-04-03", label: "Sam. 3 avril · 14h–18h", title: "Spéciale Art & Numérique", place: "Terra Numerica Sophia", audience: "Grand public" },
      { date: "2027-04-12", label: "Du 12 au 17 avril", title: "Semaine du numérique Valbonne Sophia Antipolis", place: "Terra Numerica Sophia", audience: "Tous" },
      { date: "2027-04-26", label: "26 et 27 avril", title: "Forum des maths de Porto-Vecchio", place: "Corse", audience: "Scolaires" },
      { date: "2027-04-29", label: "29 et 30 avril", title: "Événement scientifique à Corte", place: "Corse", audience: "Tous" },
    ],
  },
  {
    month: "Mai 2027",
    theme: "Robotique",
    events: [
      { date: "2027-05-08", label: "Sam. 8 mai · 14h–18h", title: "Spéciale Robotique", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
  {
    month: "Juin 2027",
    theme: "Numérique & éducation",
    events: [
      { date: "2027-06-05", label: "Sam. 5 juin · 14h–18h", title: "Spéciale Numérique & Éducation", place: "Terra Numerica Sophia", audience: "Grand public" },
      { date: "2027-06-09", label: "Mer. 9 juin", title: "Remise des prix des olympiades interacadémiques d’informatique", audience: "Scolaires" },
      { date: "2027-06-21", label: "Du 21 au 25 juin", title: "Stage de 2nde", place: "Terra Numerica Sophia", audience: "Scolaires" },
    ],
  },
  {
    month: "Juillet 2027",
    theme: "Biodiversité & numérique",
    events: [
      { date: "2027-07-03", label: "Sam. 3 juil. · 14h–18h", title: "Spéciale Biodiversité & Numérique", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
  {
    month: "Août 2027",
    theme: "Vive les vacances",
    events: [
      { date: "2027-08-07", label: "Sam. 7 août · 14h–18h", title: "Spéciale « Vive les vacances »", place: "Terra Numerica Sophia", audience: "Grand public" },
    ],
  },
];

export const schoolModules = [
  {
    name: "Déclic",
    duration: "2 heures",
    title: "La visite découverte",
    text: "La classe explore un parcours d’ateliers en demi-groupes. Les thèmes sont choisis avec vous et adaptés au niveau. En option : forum des métiers ou conférence interactive.",
  },
  {
    name: "Exploratoire",
    duration: "Plusieurs séances",
    title: "Le fil rouge de l’année",
    text: "Ateliers ludiques, conférences et rencontres métiers répartis dans l’année, en complément de votre programme.",
  },
  {
    name: "Expédition",
    duration: "Toute l’année",
    title: "Le projet qui fait grandir",
    text: "Votre classe mène un vrai projet numérique : au moins trois interventions, un suivi, puis une restitution où les élèves deviennent à leur tour passeurs de sciences.",
  },
];

export const flagshipEvents = [
  { title: "Village des sciences du numérique", when: "Octobre", where: "Terra Numerica Sophia", text: "Une semaine dédiée aux scolaires pendant la Fête de la science." },
  { title: "Semaine du numérique et des sciences informatiques", when: "Janvier", where: "Marseille", text: "Pour les écoles, collèges et lycées." },
  { title: "Semaine des maths", when: "Autour du 14 mars", where: "Toute la région", text: "Pour les élèves et leurs enseignants." },
  { title: "Semaine du numérique éducatif", when: "Printemps", where: "Nouvelle-Calédonie", text: "Pour les élèves, les équipes éducatives et les parents." },
  { title: "Forum des maths", when: "Printemps", where: "Porto-Vecchio", text: "Pour les élèves de l’académie de Corse." },
  { title: "Semaine du numérique VSA", when: "Printemps", where: "Valbonne Sophia Antipolis", text: "Six jours d’activités pour les scolaires et le grand public." },
  { title: "Olympiades d’informatique & Trophées NSI", when: "Mai–juin", where: "Avec l’Éducation nationale", text: "Remises des prix des jeunes talents." },
];

export const resources = [
  {
    title: "Portail des ressources",
    text: "Des dizaines d’ateliers documentés, prêts à animer en classe ou en médiathèque.",
    href: "https://portail.terra-numerica.org/",
    tag: "En ligne",
  },
  {
    title: "Jeux en ligne",
    text: "Algorithmes, graphes, logique : apprenez en jouant, depuis n’importe quel écran.",
    href: "https://portail.terra-numerica.org/games",
    tag: "Gratuit",
  },
  {
    title: "Manuel Galéjade",
    text: "Volume I de la collection Terra Numerica : s’initier aux maths et à l’informatique en jouant avec les graphes. Sans (presque) aucun calcul.",
    href: "https://terra-numerica.org/manuel-galejade/",
    tag: "PDF · version 2025",
  },
  {
    title: "Livret du Science Tour",
    text: "60 pages, 40 fiches d’activités conçues avec Les Petits Débrouillards et dix partenaires.",
    href: "https://terra-numerica.org/livret-activites-sttn/",
    tag: "PDF · 2025",
  },
];

export const pressHighlights = [
  { title: "Terra Numerica distingué par le Prix Gilles Dowek 2026", source: "Université Côte d’Azur", date: "Juin 2026" },
  { title: "Le Prix Gilles-Dowek met la médiation scientifique à l’honneur", source: "Inria", date: "Juin 2026" },
  { title: "Success Story : Refaites de la Science", source: "Fondation Blaise Pascal", date: "Juillet 2026" },
  { title: "« L’IA n’est pas magique, l’Homme garde la main »", source: "Nice-Matin", date: "Octobre 2025" },
  { title: "Un « musée de la culture scientifique » ludique pour « dédramatiser l’intelligence artificielle »", source: "Nice-Matin", date: "Septembre 2024" },
  { title: "Un consortium académique pour diffuser les sciences informatiques", source: "CNRS", date: "Juillet 2024" },
];

export const sciencetourTowns = [
  "Château-Arnoux",
  "Digne-les-Bains",
  "Manosque",
  "Saint-Martin-Vésubie",
  "Breil-sur-Roya",
  "Aups",
  "Brignoles",
  "Draguignan",
  "La Seyne-sur-Mer",
];

export const faqs = [
  {
    q: "Faut-il s’y connaître en informatique pour venir ?",
    a: "Pas du tout. Nos ateliers sont pensés pour les grands débutants comme pour les passionnés. On manipule, on joue, on comprend — souvent sans écran.",
  },
  {
    q: "À partir de quel âge ?",
    a: "Les samedis découverte sont conseillés dès 7 ans. Les ateliers « Robotiner en famille » accueillent les 6–12 ans avec leurs parents. Pour les scolaires, nous intervenons de la primaire au supérieur.",
  },
  {
    q: "Comment s’inscrire à un samedi à Terra Numerica Sophia ?",
    a: "Les inscriptions ouvrent environ un mois avant chaque date. Consultez l’agenda, ou écrivez-nous à contact@terra-numerica.org en indiquant le nom et le prénom de chaque participant.",
  },
  {
    q: "Pouvez-vous venir dans notre établissement ?",
    a: "Oui. Nos modules Déclic, Exploratoire et Expédition peuvent se dérouler à Terra Numerica Sophia ou directement chez vous, partout en Région Sud.",
  },
  {
    q: "Comment soutenir Terra Numerica ?",
    a: "Mécénat, sponsoring d’un dispositif (comme Orange pour le Trophée des Makers), co-création d’ateliers autour de vos innovations, mécénat de compétences… Parlons-en : contact@terra-numerica.org.",
  },
  {
    q: "Les ressources sont-elles vraiment gratuites ?",
    a: "Oui. Nos ressources sont publiées sous licence Creative Commons BY-NC-SA 4.0 : vous pouvez les utiliser, les adapter et les partager librement, hors usage commercial.",
  },
];

// Lab Créativité : groupes de travail actuels (liste relevée sur terra-numerica.org/lab-terra-numerica).
export const labGroups = [
  "Algorithmes",
  "Architecture des ordinateurs",
  "Art et Numérique",
  "Cybersécurité",
  "Emploi et Numérique",
  "Géosciences",
  "IA",
  "Jeux",
  "Jeux en Ligne",
  "Magie",
  "Neurosciences",
  "Numérique et Environnement",
  "Numérique Responsable",
  "Patrimoine informatique",
  "Pavages",
  "Géométrie",
  "Physique et Numérique",
  "Probabilité",
  "Quantique",
  "Réseaux",
  "Robotique",
  "Santé et Numérique (dont le GT Bloc augmenté avec le CHU de Nice)",
  "Société et Numérique",
  "Spatial et Numérique",
  "Ville et Numérique",
];

export const jobs = [
  {
    type: "Contrat à durée déterminée",
    title: "Chargé(e) de formation et d’animation en sciences du numérique au sein de Terra Numerica",
    detail: "Financement Région Sud. Date limite de candidature : 10 juillet 2026.",
    status: "Offre pourvue",
    url: "https://terra-numerica.org/files/2026/06/Fiche-de-poste-Formateur-Animateur.pdf",
  },
  {
    type: "Contrat à durée déterminée",
    title: "Chargé(e) d’animation en sciences du numérique au sein de Terra Numerica",
    detail: "L’offre sera prochainement mise en ligne.",
    status: "Bientôt",
  },
  {
    type: "Apprentissage",
    title: "Développement logiciel et animation scientifique à Terra Numerica (CNRS, Inria, Université Côte d’Azur)",
    detail: "Financement EUR DS4H. À partir de la rentrée 2026-2027 pour 2 ans.",
    status: "Offre pourvue",
    url: "https://terra-numerica.org/files/2026/04/Fiche-de-Poste-Apprenti-Terra-Numerica-EUR-DS4H-2026-2028.pdf",
  },
];

// Vidéos d’en-tête des pages de terra-numerica.org (identifiants YouTube).
export const pageVideos = {
  projet: "c2kGOPqLhPM",
  chiffres: "fKqHEF06wPQ",
  collectif: "2_5Ta-4Z67E",
  membres: "-d6PT9ZJo14",
  lab: "Az8ANNmb-G8",
  coordination: "e2skuYXIz-Q",
  partenaires: "RaayChSGWwU",
  financeurs: "iDaBzukgykE",
  espaces: "eu8G7O6SGJA",
  sophia: "c2kGOPqLhPM",
  reseau: "b4HQtJMJ4yE",
  ressources: "4zo9_7Gm8v4",
  offres: "_ti662hw6nQ",
  grandPublic: "9aHodqoRAHk",
  teamBuilding: "aUAnLlm9obM",
  formations: "6W_E_LUSCjc",
  stages: "PCcEUpba628",
  agenda: ["Zn-Lp_Ji_q8", "5VrD_NFpRgQ"],
};

// Listes de lecture YouTube intégrées sur terra-numerica.org.
// Identifiants recopiés tels quels depuis le site d’origine : ils sont plus courts qu’un identifiant
// de liste YouTube habituel, à vérifier auprès de Terra Numerica s’ils ne se chargent pas.
export const pagePlaylists = {
  scolaires: "PLexv5QyHl5k8",
  medias: "PLG9I_IqAxsKg",
};

// Cartes intégrées sur terra-numerica.org.
export const pageMaps = {
  espacesPartenaires: "https://www.google.com/maps/d/embed?mid=1FMAFAFWumoUHVXkD6UDnkUFlaWtgAjLw",
  sophia:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2888.272981656492!2d7.0383883153407325!3d43.62167697912241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cc2b36c6c18681%3A0x8bc83a013e598495!2sTerra%20Numerica!5e0!3m2!1sen!2sfr!4v1655478486398!5m2!1sen!2sfr",
};

// Reportages TV : la page source ne donne pas de titres, seulement les lecteurs intégrés.
export const tvReports = [
  { kind: "external" as const, url: "https://embed.francetv.fr/c480498ac7556205711ced491ae6eed2", channel: "France Télévisions" },
  { kind: "youtube" as const, id: "0xZDtAOjvzA" },
  { kind: "youtube" as const, id: "iJlZdBVdlGk" },
  { kind: "external" as const, url: "https://videos.tvmonaco.com/content/ia-qui-sont-elles", channel: "TV Monaco · « IA : qui sont-elles ? »" },
  { kind: "youtube" as const, id: "1WPU2imQLP4" },
  { kind: "youtube" as const, id: "d2dvs7et2xw" },
];
