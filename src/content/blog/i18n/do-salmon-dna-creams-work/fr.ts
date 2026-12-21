import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Les crèmes à l’ADN de saumon sont-elles efficaces ?",
  description: "Une crème ou un sérum à l’ADN de saumon (PDRN) traverse-t-il la peau, vaut-il les injections, qui doit l’éviter ? Les preuves et leurs limites, par un chirurgien ORL.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "En bref : une crème à l’ADN de saumon peut hydrater et apaiser la peau, mais ne remplace pas le traitement injecté. Il n’y a pas assez d’études montrant qu’une crème a le même effet." },
    { type: 'h2', text: "Qu’est-ce que l’ADN de saumon ?" },
    { type: 'p', text: "Sur les étiquettes, on lit PDRN ou polynucléotide (PN). Ce sont des fragments d’ADN purifiés, issus de sperme de saumon ou de truite, censés soutenir la réparation de la peau. Le traitement injecté est décrit dans [ADN de saumon et rajeunissement](/blog/salmon-dna-skin-rejuvenation)." },
    { type: 'h2', text: "Pourquoi une crème n’est-elle pas une injection ?" },
    { type: 'p', text: "Le problème n’est pas la substance, mais l’endroit qu’elle atteint. La couche supérieure de la peau sert à garder les grosses molécules dehors, et les fragments d’ADN sont gros. L’injection dépose la substance en profondeur ; avec une crème, l’essentiel reste en surface." },
    { type: 'p', text: "La plupart des études portent aussi sur des injections. Leurs bons résultats sur les rides et la texture ne se transposent pas aux crèmes." },
    { type: 'p', text: "Il existe une exception : dans une étude publiée dans PLOS One en juillet 2026, une crème contour des yeux contenant du PDRN d’une taille moléculaire précise a été testée quatre semaines chez 31 volontaires, avec des résultats positifs sur certaines mesures des rides. C’est encourageant, mais petit, court et limité à une formule ; cela ne vaut pas pour les autres produits." },
    { type: 'callout', text: "Quand vous lisez « cliniquement prouvé », demandez : prouvé avec cette crème, ou avec une aiguille ?" },
    { type: 'h2', text: "La crème est-elle donc inutile ?" },
    { type: 'p', text: "Pas forcément, mais souvent pour une autre raison. Ces produits contiennent en général des hydratants bien connus comme l’acide hyaluronique, la glycérine et la niacinamide. Si la peau paraît plus rebondie et lumineuse, c’est sans doute grâce à eux." },
    { type: 'h2', text: "Vaut-elle son prix ?" },
    { type: 'p', text: "Ce qui est bien prouvé pour la peau n’est pas cher :" },
    {
      type: 'ul',
      items: [
        "Une protection solaire à large spectre chaque jour",
        "Un rétinoïde bien dosé le soir (pas pendant la grossesse)",
        "Une crème hydratante simple qui vous convient",
      ],
    },
    { type: 'p', text: "Si ces bases sont là, une crème à l’ADN de saumon est un plus, pas un fondement." },
    { type: 'h2', text: "Qui doit être prudent ?" },
    {
      type: 'ul',
      items: [
        "En cas d’allergie au poisson, demandez d’abord à votre médecin.",
        "Peau sensible ou rosacée : testez une petite zone à l’intérieur du bras.",
        "Pas assez de données pour la grossesse et l’allaitement.",
        "Ne l’associez pas au microneedling à la maison. Faire passer un produit non stérile sous la peau expose à une infection ou à une réaction.",
      ],
    },
    { type: 'h2', text: "En résumé" },
    { type: 'p', text: "Attendez d’une crème un soin, pas un traitement. Savoir ce que vous voulez vraiment changer compte plus que le produit choisi." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Ye R. et al. Topical medium-length PDRN. PLOS One, 2026. https://doi.org/10.1371/journal.pone.0350905",
        "Dermatology Times. Social media mythbusters: PDRN serums. https://www.dermatologytimes.com/view/social-media-mythbusters-pdrn-serums",
        "Efficacité des polynucléotides en médecine esthétique : revue systématique. https://pubmed.ncbi.nlm.nih.gov/39645667/",
        "Polynucléotides en médecine esthétique : revue, 2024. https://pmc.ncbi.nlm.nih.gov/articles/PMC11311621/",
      ],
    },
  ],
};

export default t;
