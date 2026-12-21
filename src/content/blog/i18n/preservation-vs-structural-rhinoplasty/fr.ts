import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Rhinoplastie de préservation ou structurelle : laquelle pour quel nez ?",
  description: "Qu’est-ce que la rhinoplastie de préservation, en quoi diffère-t-elle de la méthode structurelle, l’une est-elle meilleure ? Un chirurgien ORL fait le point.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Les patients arrivent aujourd’hui avec le nom d’une technique : « Je veux une rhinoplastie de préservation. » C’est compréhensible, le mot « préservation » sonne bien. Mais il n’y a pas une bonne et une mauvaise méthode : ce sont deux solutions pour des nez différents." },
    { type: 'h2', text: "Quelle est la différence ?" },
    { type: 'p', text: "Imaginez un nez avec une bosse comme le toit d’une maison. Avec la méthode structurelle, on abaisse le dessus du toit, puis on referme et on soutient la partie ouverte. Avec la préservation, on ne touche pas au dessus : on retire une fine bande en dessous et tout le toit descend d’un seul bloc." },
    { type: 'p', text: "C’est là son attrait : la surface naturelle de l’arête n’est pas modifiée." },
    { type: 'h2', text: "Que disent les études ?" },
    { type: 'p', text: "Une analyse de 2025 portant sur 753 patients a montré une satisfaction esthétique plus élevée après préservation. Une synthèse de 2026 rapporte que cette différence précoce disparaît à 12 – 18 mois, les deux méthodes donnant alors des résultats semblables. Aucun avantage net n’est démontré pour la respiration." },
    { type: 'callout', text: "Ce n’est pas le nom de la méthode qui décide du résultat, mais son adéquation à votre nez." },
    { type: 'h2', text: "À qui la préservation peut-elle convenir ?" },
    {
      type: 'ul',
      items: [
        "Première opération",
        "Arête régulière avec une bosse modérée",
        "Nez dans l’axe ou presque",
      ],
    },
    { type: 'h2', text: "Quand la méthode structurelle passe-t-elle devant ?" },
    {
      type: 'ul',
      items: [
        "Déviation marquée ou ancienne fracture",
        "Arête irrégulière",
        "Peau épaisse qui demande un soutien solide",
        "Rhinoplastie secondaire",
        "Parois latérales faibles ou qui s’affaissent",
      ],
    },
    { type: 'p', text: "Beaucoup de nez sont traités par un mélange : l’arête est préservée et la pointe soutenue de façon structurelle. « L’une ou l’autre » est souvent la mauvaise question." },
    { type: 'h2', text: "Quelles sont les limites ?" },
    { type: 'p', text: "Après une préservation, une partie de la bosse peut revenir et la déviation n’être corrigée qu’en partie. Après la méthode structurelle, on peut voir des irrégularités ou un rétrécissement au milieu. Les deux peuvent demander une retouche." },
    { type: 'h2', text: "Quelle méthode est-ce que j’utilise ?" },
    { type: 'p', text: "Je ne pratique pas la rhinoplastie de préservation. Je travaille avec la méthode structurelle, le plus souvent en technique ouverte et au [piézo](/blog/piezo-rhinoplasty). Si, à l’examen, je pense que la préservation convient mieux à votre nez, je vous le dirai ; il faudra alors prendre l’avis d’un chirurgien qui la pratique régulièrement." },
    { type: 'h2', text: "Que demander ?" },
    {
      type: 'steps',
      items: [
        { title: "Mon arête convient-elle à la préservation ?", text: "L’examen y répond, parfois avec une imagerie." },
        { title: "Que ferez-vous si cette technique ne marche pas ?", text: "Le plan peut changer pendant l’opération. Il faut une seconde solution." },
        { title: "Que devrais-je voir au bout d’un an ?", text: "Parlez de la première année, pas du premier mois." },
      ],
    },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Préservation et rhinoplastie conventionnelle : revue systématique, Frontiers in Surgery, 2026. https://www.frontiersin.org/journals/surgery/articles/10.3389/fsurg.2026.1788643/full",
        "Résultats rapportés par les patients : méta-analyse, Aesthetic Plastic Surgery, 2025. https://scholars.duke.edu/publication/1673161",
        "Comparaison randomisée des deux méthodes (34 patients). https://pubmed.ncbi.nlm.nih.gov/36302983/",
      ],
    },
  ],
};

export default t;
