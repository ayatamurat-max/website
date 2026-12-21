import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Opération des amygdales et des végétations : la récupération jour par jour",
  description: "Combien de temps dure la douleur, la couche blanche est-elle normale, quand le risque de saignement est-il le plus élevé, quand retourner à l’école ? Un ORL explique.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Après une opération des amygdales, on me demande surtout « quand est-ce que ça passe ? ». L’information la plus utile est plutôt « quels jours faut-il surveiller ? ». La récupération n’est pas une ligne droite : après le cinquième jour, la douleur peut augmenter de nouveau, et c’est aussi à ce moment que le risque de saignement est le plus élevé." },
    { type: 'h2', text: "Amygdales ou végétations ?" },
    { type: 'p', text: "Les amygdales sont visibles, de chaque côté de la gorge. Les végétations se trouvent derrière le nez, ne se voient pas par la bouche et sont les plus grosses entre 2 et 7 ans. Chez l’enfant, on traite souvent les deux en une fois. La récupération diffère : après les végétations seules, l’enfant va mieux en quelques jours ; les amygdales demandent environ deux semaines." },
    { type: 'h2', text: "Quand opérer ?" },
    {
      type: 'ul',
      items: [
        "Angines qui reviennent plusieurs fois par an",
        "Ronflement avec pauses respiratoires pendant le sommeil",
        "Abcès près de l’amygdale",
        "Respiration par la bouche permanente, liquide dans les oreilles et baisse de l’audition dues aux végétations",
        "Augmentation d’un seul côté ou aspect suspect",
      ],
    },
    { type: 'p', text: "Si les symptômes sont légers, on peut aussi surveiller : les végétations diminuent avec l’âge." },
    { type: 'h2', text: "Après les amygdales, jour par jour" },
    {
      type: 'steps',
      items: [
        { title: "Jour de l’opération", text: "La gorge fait mal, on donne des antidouleurs. Une fois les nausées passées : de l’eau, puis des boissons fraîches ou tièdes. En général, une nuit à l’hôpital." },
        { title: "Jours 1 à 4", text: "La douleur peut aller vers les oreilles ; ce n’est pas un problème d’oreille. Une couche blanc-jaune se forme à la place des amygdales. C’est la cicatrisation, pas une infection." },
        { title: "Jours 5 à 10", text: "La couche se détache et la douleur peut remonter. Le risque de saignement est maximal." },
        { title: "Jours 10 à 14", text: "La douleur baisse nettement, l’alimentation redevient normale. Retour à l’école ou au travail." },
        { title: "Semaines 3 à 6", text: "La zone cicatrise complètement." },
      ],
    },
    { type: 'callout', text: "Donnez les antidouleurs selon le rythme fixé par le médecin, pas « si ça fait très mal ». Un enfant qui a mal ne boit pas, et un enfant qui ne boit pas a plus mal." },
    { type: 'h2', text: "Si seules les végétations ont été retirées" },
    { type: 'p', text: "La douleur est en général légère. Nez bouché, mauvaise haleine et mucus teinté de sang sont possibles quelques jours. La plupart des enfants reprennent l’école en 3 à 7 jours. Le ronflement peut persister au début à cause du gonflement." },
    { type: 'h2', text: "Que manger ?" },
    { type: 'p', text: "Boire compte plus que manger. Eau, soupe tiède, yaourt, glace et purée conviennent. Évitez les aliments durs qui grattent, comme les chips et la croûte de pain, et les boissons acides." },
    { type: 'h2', text: "Consultez immédiatement" },
    {
      type: 'ul',
      items: [
        "Sang rouge frais par la bouche ou le nez : appelez même pour quelques gouttes et allez aux urgences si cela continue.",
        "Un enfant qui avale sans arrêt ou pâlit avale peut-être du sang.",
        "Fièvre au-dessus de 38,5 °C.",
        "Ne boit pas du tout, pas d’urine depuis 8 heures, somnolence inhabituelle.",
        "Difficulté à respirer ou impossibilité de tourner le cou.",
      ],
    },
    { type: 'p', text: "En cas de saignement, penchez la tête en avant et crachez le sang au lieu de l’avaler. Un saignement survient chez environ 2 à 5 patients sur 100 après les amygdales." },
    { type: 'h2', text: "L’immunité baisse-t-elle ?" },
    { type: 'p', text: "Il n’a pas été démontré que l’opération affaiblit les défenses. D’autres tissus lymphatiques de la gorge font le même travail. Tous les détails sont dans les formulaires [amygdalectomie](/belgeler/onam-formlari/tonsillektomi) et [adénoïdectomie](/belgeler/onam-formlari/adenoidektomi)." },
  ],
};

export default t;
