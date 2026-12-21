import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Lavage de nez à l’eau salée : recette et étapes",
  description: "Quelle quantité de sel, faut-il du bicarbonate, combien de fois par jour ? Un chirurgien ORL explique la recette, les gestes et quand ne pas faire de lavage de nez.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "En bref : une cuillère à café d’un mélange de sel non iodé et de bicarbonate dans 240 ml d’eau bouillie puis tiédie. Les détails comptent, car ce qui brûle n’est en général pas le lavage, mais un mauvais dosage." },
    { type: 'h2', text: "La recette" },
    {
      type: 'ul',
      items: [
        "Mélangez 3 cuillères à café de sel non iodé, sans additifs, et 1 cuillère à café de bicarbonate de sodium. Gardez au sec dans un récipient fermé.",
        "Pour chaque lavage, ajoutez 1 cuillère à café du mélange à 240 ml d’eau.",
        "Si cela brûle, mettez-en moins.",
      ],
    },
    { type: 'p', text: "Il s’agit d’une cuillère-mesure de 5 ml. En cas de doute, prenez des sachets tout prêts en pharmacie." },
    { type: 'h2', text: "Quelle eau ?" },
    { type: 'p', text: "Jamais directement du robinet. Utilisez de l’eau distillée, stérile ou bouillie puis refroidie. C’est rare, mais des germes de l’eau du robinet peuvent provoquer une infection grave en entrant par le nez. Je compare toutes les options, y compris l’eau en bouteille, dans [quelle eau pour le lavage de nez](/blog/which-water-for-nasal-rinse)." },
    { type: 'h2', text: "Étape par étape" },
    {
      type: 'steps',
      items: [
        { title: "Lavez vos mains et préparez le flacon", text: "Flacon de lavage, neti ou grosse seringue sans aiguille." },
        { title: "Penchez-vous au-dessus du lavabo", text: "Tournez un peu la tête, gardez la bouche ouverte et respirez par la bouche." },
        { title: "Versez doucement dans la narine du haut", text: "L’eau ressort par l’autre narine ou la bouche. N’appuyez pas fort." },
        { title: "Lavez l’autre côté", text: "La moitié de l’eau pour chaque côté." },
        { title: "Mouchez-vous doucement", text: "Un côté après l’autre, sans forcer. Se moucher fort peut pousser l’eau vers l’oreille." },
        { title: "Nettoyez le flacon", text: "Rincez à l’eau bouillie ou distillée et laissez sécher à l’air." },
      ],
    },
    { type: 'h2', text: "Combien de fois ?" },
    { type: 'p', text: "Une à deux fois par jour suffisent à la plupart des gens pendant les symptômes. Si vous utilisez un spray médicamenteux, lavez d’abord, puis pulvérisez." },
    { type: 'callout', text: "Le lavage doit être doux. Si vos oreilles se bouchent, la pression est trop forte." },
    { type: 'h2', text: "Quand s’abstenir ou demander avis ?" },
    {
      type: 'ul',
      items: [
        "Nez complètement bouché, l’eau ne passe pas : ne forcez pas.",
        "Douleur ou infection de l’oreille : faites une pause.",
        "Opération récente du nez : attendez le feu vert de votre chirurgien.",
        "Jeune enfant : demandez la quantité et la méthode à votre médecin.",
      ],
    },
    { type: 'p', text: "Si les symptômes durent plus de 10 jours, ou en cas de forte fièvre, de douleur intense du visage ou de gonflement autour d’un œil, ne perdez pas de temps avec les lavages : faites-vous examiner." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "American Academy of Allergy, Asthma & Immunology. Saline Sinus Rinse Recipe. https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/saline-sinus-rinse-recipe",
        "MedlinePlus. Saline nasal washes. https://medlineplus.gov/ency/patientinstructions/000801.htm",
      ],
    },
  ],
};

export default t;
