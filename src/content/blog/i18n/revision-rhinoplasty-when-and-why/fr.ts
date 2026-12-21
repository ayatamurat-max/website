import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Rhinoplastie secondaire : quand, pourquoi et pour qui ?",
  description: "Déçu après une rhinoplastie ? Combien de temps attendre, quand une reprise a du sens, pourquoi elle est plus difficile et d’où vient le cartilage.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Si, après une opération du nez, vous vous regardez dans le miroir en pensant « ce n’est pas ce qui était prévu », la première question n’est pas qui peut corriger, mais quand décider. Le nez du sixième mois n’est souvent pas encore le nez définitif." },
    { type: 'h2', text: "Pourquoi attendre au moins 12 mois ?" },
    { type: 'p', text: "Le gonflement de la pointe dure des mois, et plus d’un an avec une peau épaisse. Dans un nez gonflé, un petit excès comme un petit manque peuvent tromper. Une deuxième opération sur un tissu encore dur laisse aussi plus de cicatrices. La plupart des chirurgiens attendent donc au moins un an." },
    { type: 'p', text: "Certaines situations n’attendent pas : douleur qui augmente, fièvre, gonflement rapide d’un seul côté, saignement qui ne s’arrête pas ou choc sur le nez. Elles demandent un examen immédiat." },
    { type: 'h2', text: "Est-ce fréquent ?" },
    { type: 'p', text: "Les chiffres publiés vont le plus souvent de 5 à 15 %. Dans une étude de plus de 175 000 patients, 3,1 % ont été réopérés après une première septorhinoplastie, et 11 % après une reprise. Le risque d’avoir besoin d’une troisième opération est donc plus élevé que celui d’une deuxième. C’est une bonne raison de ne pas se précipiter." },
    { type: 'h2', text: "Les raisons les plus fréquentes" },
    {
      type: 'ul',
      items: [
        "Une bosse qui reste ou réapparaît, des irrégularités de l’arête",
        "Une pointe tombante ou asymétrique",
        "Un nez encore dévié",
        "Un affaissement parce que trop de tissu a été retiré",
        "Une gêne pour respirer : la plupart des personnes qui demandent une reprise ont un problème de forme et de respiration à la fois",
      ],
    },
    { type: 'h2', text: "Pourquoi est-ce plus difficile ?" },
    { type: 'p', text: "Les couches de tissu sont collées entre elles, la circulation de la peau a changé et surtout il manque du matériau. Le cartilage de la cloison ne suffit souvent plus : on en prélève alors dans l’oreille ou une côte." },
    { type: 'callout', text: "Dans une reprise, il s’agit le plus souvent non pas d’enlever, mais de remettre." },
    { type: 'h2', text: "Qu’apporter à la consultation ?" },
    {
      type: 'steps',
      items: [
        { title: "Le compte rendu de la première opération", text: "Quelle technique, du cartilage a-t-il été prélevé ? Vous pouvez le demander à l’hôpital." },
        { title: "Des photos", text: "Avant l’opération, le premier mois et aujourd’hui." },
        { title: "Votre gêne en une phrase", text: "Pas « je n’aime pas », mais « la pointe tombe vue de gauche » ou « je ne respire pas à droite »." },
      ],
    },
    { type: 'h2', text: "Quand est-ce que je la déconseille ?" },
    { type: 'p', text: "Si le défaut est très petit et le risque plus grand que le bénéfice, si le souhait ne correspond pas à l’anatomie ou s’il est simplement trop tôt, attendre est la meilleure décision. Ce n’est pas agréable à entendre, mais une deuxième opération se rattrape moins bien que la première." },
    { type: 'p', text: "Si vous préparez votre première opération, lisez les risques dans le [formulaire de consentement](/belgeler/onam-formlari/rinoplasti)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Taux de reprise et facteurs de risque en septorhinoplastie (175 842 patients), JAMA Facial Plastic Surgery, 2016. https://journals.sagepub.com/doi/full/10.1001/jamafacial.2015.2194",
        "Facteurs prédictifs de reprise. https://pmc.ncbi.nlm.nih.gov/articles/PMC6191217",
        "Différences entre rhinoplastie primaire et secondaire. https://pubmed.ncbi.nlm.nih.gov/34270514/",
      ],
    },
  ],
};

export default t;
