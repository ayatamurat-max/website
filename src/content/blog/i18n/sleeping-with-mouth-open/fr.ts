import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Dormir la bouche ouverte : est-ce la faute du nez ?",
  description: "Pourquoi dormir la bouche ouverte et se réveiller la bouche sèche ? Nez bouché, cloison déviée, allergie, végétations et apnée du sommeil, expliqués par un chirurgien ORL.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Si vous vous réveillez la bouche sèche, si l’oreiller est humide ou si l’on vous dit « tu dors la bouche ouverte », regardez d’abord du côté du nez. Pendant le sommeil, respirer par le nez est la voie naturelle ; la bouche s’ouvre en général quand le nez ne suffit pas." },
    { type: 'h2', text: "Pourquoi le nez se bouche-t-il plus la nuit ?" },
    { type: 'p', text: "En position allongée, les vaisseaux du nez se remplissent et la muqueuse gonfle. Si un côté est déjà étroit, il peut ne plus rester de passage quand le côté du dessous se ferme. Un nez qui suffit le jour ne suffit alors plus la nuit." },
    { type: 'h2', text: "Les causes les plus fréquentes" },
    {
      type: 'ul',
      items: [
        "Cloison déviée : c’est en général toujours le même côté.",
        "Allergie : éternuements, démangeaisons, pire selon la saison ou la poussière.",
        "Usage prolongé d’un spray décongestionnant : voir [dépendance au spray nasal](/blog/nasal-spray-addiction).",
        "Cornets gonflés en permanence.",
        "Grosses végétations et amygdales chez l’enfant.",
        "Valve nasale faible : l’aile du nez s’affaisse à l’inspiration.",
      ],
    },
    { type: 'p', text: "Si la bouche s’ouvre alors que le nez est dégagé, la position sur le dos, la forme de la mâchoire ou l’habitude peuvent aussi jouer." },
    { type: 'h2', text: "Si vous ronflez aussi" },
    { type: 'p', text: "Ronflement et apnée du sommeil ne sont pas synonymes. Si quelqu’un a vu votre respiration s’arrêter, si vous vous réveillez en suffoquant, avec des maux de tête le matin ou une forte somnolence le jour, il faut un bilan du sommeil. Un nez bouché favorise la respiration buccale et le ronflement, mais dégager le nez ne traite pas toutes les apnées." },
    { type: 'callout', text: "Avant de vous scotcher la bouche, cherchez pourquoi le nez est bouché. Le scotch est risqué en cas de nez bouché ou d’apnée." },
    { type: 'p', text: "Plus de détails : [scotch sur la bouche](/blog/mouth-taping-sleep)." },
    { type: 'h2', text: "Que pouvez-vous essayer ?" },
    {
      type: 'steps',
      items: [
        { title: "Notez pendant une semaine", text: "Quel côté, dans quelle position, bouche sèche le matin ?" },
        { title: "Lavez le nez à l’eau salée", text: "Avant de dormir, avec la bonne eau." },
        { title: "Relevez la tête du lit, dormez sur le côté", text: "Cela aide certaines personnes." },
        { title: "Moins d’alcool et de repas lourds le soir", text: "Les deux peuvent aggraver le ronflement." },
      ],
    },
    { type: 'h2', text: "Quand consulter ?" },
    { type: 'p', text: "Si cela dure plus de quelques semaines, si c’est toujours le même côté ou si vous avez un signe d’apnée. On regarde l’intérieur du nez, au besoin avec un endoscope. Si la cloison est nettement déviée, on parle de [septoplastie](/septoplasti) ; en cas d’allergie, on commence par les médicaments. Le [court questionnaire](/araclar/nefes-testi) montre votre profil." },
    { type: 'p', text: "Chez l’enfant, une respiration buccale permanente peut influencer le développement des dents et du visage. Mieux vaut un examen ORL que d’attendre que « ça passe en grandissant »." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Nasal obstruction in snoring and obstructive sleep apnea : revue. https://pubmed.ncbi.nlm.nih.gov/9809490/",
        "MSD Manual. Snoring. https://www.msdmanuals.com/en-jp/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring",
      ],
    },
  ],
};

export default t;
