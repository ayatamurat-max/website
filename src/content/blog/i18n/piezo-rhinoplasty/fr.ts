import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Rhinoplastie piézo : ce qu’elle change et ce qu’elle ne change pas",
  description: "Qu’est-ce que la rhinoplastie piézo ou ultrasonique ? Moins de bleus, meilleur résultat ? Un chirurgien ORL explique ce que montrent les études, et ce qu’elles ne montrent pas.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Le piézo est un appareil qui coupe et façonne l’os du nez par vibrations ultrasoniques. Ce n’est pas le nom d’une opération, mais un outil pour l’étape osseuse. Je l’utilise avec la technique ouverte dans la plupart de mes rhinoplasties, mais ce qu’on peut en attendre a des limites." },
    { type: 'h2', text: "Que fait le piézo ?" },
    { type: 'p', text: "Dans la méthode classique, l’os est coupé avec de fins ciseaux, les ostéotomes, puis lissé à la râpe. L’embout piézo coupe l’os par de toutes petites vibrations. Elles agissent sur les tissus durs et risquent moins de blesser les tissus mous autour." },
    { type: 'p', text: "Pour le chirurgien, la vraie différence est le contrôle : on voit où se trouve la coupe et où elle va." },
    { type: 'h2', text: "Que disent les études ?" },
    { type: 'p', text: "Une analyse de 2024 a réuni 12 essais randomisés : 292 cas opérés au piézo et 338 par la méthode classique. Le gonflement était moindre dans le groupe piézo aux 2e et 7e jours. Des synthèses plus anciennes vont dans le même sens pour les bleus et la douleur." },
    { type: 'p', text: "Notez bien de quoi il s’agit : de la première semaine. L’outil qui coupe l’os ne décide pas à lui seul de l’aspect du nez un an plus tard." },
    { type: 'h2', text: "Que ne change-t-il pas ?" },
    {
      type: 'ul',
      items: [
        "Il ne façonne pas la pointe. Elle est en cartilage : ce sont les sutures et le soutien qui comptent.",
        "Il n’affine pas une peau épaisse.",
        "Il ne corrige pas à lui seul une cloison déviée ou un problème de respiration.",
        "Il ne transforme pas un mauvais plan en bon plan.",
        "Il ne raccourcit pas toute la récupération. Le gonflement de la pointe met toujours des mois à partir.",
      ],
    },
    { type: 'callout', text: "Ce qui compte, c’est le plan, pas le nom de l’outil." },
    { type: 'h2', text: "Faut-il l’utiliser pour tous les nez ?" },
    { type: 'p', text: "Non. S’il n’y a rien à faire sur l’os, par exemple quand on ne corrige que la pointe, le piézo apporte peu. En cas de bosse, d’os larges ou d’arête déviée, une coupe contrôlée est utile." },
    { type: 'h2', text: "Aurai-je des bleus ?" },
    { type: 'p', text: "Peut-être, mais ce n’est pas une règle. Dans ma pratique, la plupart des patients n’ont pas de bleus marqués. Les anticoagulants, certains compléments et le tabac peuvent changer cela : signalez tout ce que vous prenez." },
    { type: 'h2', text: "Que demander à votre chirurgien ?" },
    { type: 'p', text: "Plutôt que « Utilisez-vous le piézo ? », demandez « Que prévoyez-vous sur l’os de mon nez, et pourquoi ? ». La seconde réponse vous en dira bien plus. Pour l’évolution générale, lisez [la récupération semaine par semaine](/blog/rhinoplasty-recovery-timeline)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Piézochirurgie et ostéotomie classique : méta-analyse d’essais randomisés, Journal of Clinical Medicine, 2024. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11242129/",
        "Tsikopoulos A. et al. Piezoelectric or Conventional Osteotomy in Rhinoplasty? ORL, 2020. https://doi.org/10.1159/000506707",
      ],
    },
  ],
};

export default t;
