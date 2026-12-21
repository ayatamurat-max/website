import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Oreille bouchée : cérumen, liquide ou perte d’audition brutale ?",
  description: "Pourquoi ai-je l’oreille bouchée, que faire à la maison et que faut-il éviter ? Distinguer cérumen, liquide, pression après un vol et surdité brusque, qui est une urgence.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "La plupart des causes sont simples : cérumen, rhume, avion. Mais la même sensation peut signaler une urgence. D’abord une question : votre audition a-t-elle baissé d’un coup ?" },
    { type: 'callout', text: "Si l’audition d’une oreille a chuté brusquement ou en quelques jours, n’attendez pas. Ne pensez pas d’office au cérumen. Consultez un ORL ou les urgences le jour même." },
    { type: 'p', text: "Pourquoi il faut traiter tôt : voir [perte auditive brutale](/blog/sudden-hearing-loss)." },
    { type: 'h2', text: "Causes probables selon les signes" },
    {
      type: 'ul',
      items: [
        "Sensation de plein installée lentement, démangeaisons, pire après la douche : peut-être du cérumen.",
        "Pendant ou après un rhume, claquement en avalant : pression ou liquide dans l’oreille moyenne.",
        "Après un vol ou une plongée : la pression ne s’est peut-être pas équilibrée.",
        "Douleur, écoulement, oreille sensible au toucher : infection du conduit ou de l’oreille moyenne.",
        "Avec acouphènes et vertiges : l’oreille interne doit être examinée.",
        "Sensation qui change en bougeant la mâchoire : l’articulation peut être en cause.",
      ],
    },
    { type: 'h2', text: "Si c’est du cérumen" },
    { type: 'p', text: "Il s’élimine normalement tout seul. Les cotons-tiges le repoussent et le tassent. Des gouttes ramollissantes suffisent à la plupart des gens. Rien ne prouve l’efficacité des bougies d’oreille ni des aspirateurs d’oreille. En cas de tympan perforé, d’aérateur, de douleur ou d’écoulement, demandez avis avant les gouttes. Plus de détails : [cérumen et cotons-tiges](/blog/earwax-cotton-swabs)." },
    { type: 'h2', text: "Si c’est du liquide ou de la pression" },
    { type: 'p', text: "Après un rhume, cela passe en général en quelques semaines. Avaler, mâcher un chewing-gum et bâiller aident. On peut se pincer le nez et souffler très doucement, jamais en force." },
    { type: 'p', text: "Chez l’adulte, un liquide d’un seul côté qui persiste des semaines doit être examiné. Très rarement, la cause est une masse derrière le nez, visible seulement à l’endoscope." },
    { type: 'h2', text: "Chez l’enfant" },
    { type: 'p', text: "Un enfant ne dit pas toujours « mon oreille est bouchée ». Il monte le son de la télévision, ne répond pas quand on l’appelle ou semble absent en classe. Le liquide disparaît en général en 3 mois ; au-delà, il faut un test d’audition et un suivi." },
    { type: 'h2', text: "Quand consulter ?" },
    {
      type: 'steps',
      items: [
        { title: "Aujourd’hui", text: "Perte auditive brutale, vertige intense, visage qui tombe, gonflement derrière l’oreille avec fièvre." },
        { title: "Dans les jours qui viennent", text: "Douleur, écoulement, audition qui baisse progressivement." },
        { title: "Dans le mois", text: "Oreille bouchée depuis plus de trois semaines, cérumen récidivant, acouphène nouveau." },
      ],
    },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "NHS. Earwax build-up. https://www.nhs.uk/conditions/earwax/",
        "NHS. Glue ear. https://www.nhs.uk/conditions/glue-ear/",
        "RNID. Sudden hearing loss. https://rnid.org.uk/information-and-support/hearing-loss/types-and-causes/sudden-hearing-loss/",
      ],
    },
  ],
};

export default t;
