import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Simulation 3D ou IA avant une rhinoplastie : peut-on s’y fier ?",
  description: "Une simulation montre-t-elle le vrai résultat, les applications et images d’IA sont-elles utiles ? Ce que disent les études et l’avis d’un chirurgien ORL.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Une simulation n’est pas une promesse, c’est un outil de discussion. Bien utilisée, elle vous aide à expliquer ce que vous voulez. Mal utilisée, elle fait d’un nez impossible l’objectif à atteindre." },
    { type: 'h2', text: "Trois choses différentes sous un même nom" },
    {
      type: 'ul',
      items: [
        "La simulation en consultation : le chirurgien montre sur votre visage des changements réalisables.",
        "Les systèmes de scan 3D : ils travaillent avec des mesures sur une image en trois dimensions.",
        "Les applications et filtres d’IA : ils produisent un beau visage sans rien savoir de votre cartilage ni de votre peau.",
      ],
    },
    { type: 'p', text: "Les deux premiers concernent un plan chirurgical. Le troisième est un divertissement." },
    { type: 'h2', text: "Que disent les études ?" },
    { type: 'p', text: "Dans une étude de 2025 portant sur 38 patients, plus la simulation 3D était proche du résultat réel, plus les patients étaient satisfaits. L’étude est petite et rétrospective : elle montre un lien, pas une cause." },
    { type: 'p', text: "Dans une étude plus ancienne, trois spécialistes ORL ont comparé simulations et résultats et noté la précision globale à 86 %. Les patients avec et sans simulation étaient aussi satisfaits les uns que les autres." },
    { type: 'p', text: "Une simulation peut donc être assez fidèle, mais ne rend pas à elle seule plus heureux." },
    { type: 'h2', text: "Que ne peut-elle pas montrer ?" },
    {
      type: 'ul',
      items: [
        "Comment votre peau se posera sur la nouvelle charpente",
        "Combien de temps durera le gonflement",
        "Comment évoluera la cicatrice interne",
        "Comment vous respirerez",
      ],
    },
    { type: 'callout', text: "À l’écran, le nez est immobile. Un vrai nez respire, sourit et change pendant un an." },
    { type: 'h2', text: "Comment l’utiliser ?" },
    {
      type: 'steps',
      items: [
        { title: "Parlez de direction, pas de cible", text: "Non pas « exactement ça », mais « réduire la bosse à peu près autant »." },
        { title: "Interrogez le chirurgien", text: "« Quelle partie de cette image est impossible avec mon nez ? » C’est la réponse la plus utile." },
        { title: "Apportez vos images, en les expliquant", text: "Dites ce qui vous plaît ; l’image n’est pas un plan." },
      ],
    },
    { type: 'h2', text: "Pourquoi n’y a-t-il pas d’outil « voyez votre nouveau nez » ici ?" },
    { type: 'p', text: "Parce qu’une image créée sans examen n’a pas de valeur médicale et que votre photo est une donnée personnelle. Vous pouvez remplir le [questionnaire de pré-évaluation](/araclar/on-degerlendirme). Ce que je pense des visages créés par l’IA est dans [cet article](/blog/ai-face-rhinoplasty-consultation)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Précision de la simulation 3D et satisfaction après rhinoplastie (38 patients), 2025. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12493035/",
        "Précision de la simulation informatique préopératoire. https://pubmed.ncbi.nlm.nih.gov/25158684",
      ],
    },
  ],
};

export default t;
