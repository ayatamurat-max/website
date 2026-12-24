import type { CrystalStrings } from './types';

const t: CrystalStrings = {
  dizzy: 'Vertige', level: 'Niveau', stage: 'Zone de jeu. Tournez la tête avec les flèches gauche et droite du clavier.', gravity: 'Gravité', nest: 'Maison', sensor: 'Capteur', left: 'Tourner à gauche', right: 'Tourner à droite',
  postures: ['Assis', 'Allongé sur le dos', 'Se tourne de l’autre côté', 'Se redresse'],
  startTitle: 'Les cristaux se sont échappés', startText: 'Tournez la tête vers l’arrière, dans le sens de la flèche, pour que les cristaux glissent dans le canal et rentrent chez eux. Si vous vous pressez, le vertige augmente.',
  playSensor: 'Jouer en inclinant le téléphone', playFinger: 'Jouer avec le doigt', play: 'Commencer', noSensor: 'Le capteur de mouvement n’est pas disponible. Tournez avec le doigt ou les boutons.',
  msgLean: 'Inclinez doucement le téléphone sur le côté. Plus vous inclinez, plus ça tourne vite.', msgTurn: 'Tournez la tête avec le doigt ou les boutons.',
  msgFast: 'Les cristaux vont trop vite. Arrêtez-vous, laissez-les se poser.', msgWrong: 'Mauvais sens. Les cristaux glissent vers le capteur.', msgCupula: 'Les cristaux ont heurté le capteur !', msgJolt: 'Attention, le patient va bouger la tête !', msgHome: 'Un cristal est rentré.',
  lostTitle: 'Trop de vertige', lostText: 'Tournez un peu, attendez que les cristaux s’arrêtent, puis continuez.', retry: 'Réessayer',
  wonTitle: 'Les cristaux sont rentrés !', next: 'Niveau suivant', again: 'Refaire ce niveau',
  facts: ['Ces cristaux existent vraiment : de minuscules grains de carbonate de calcium dans l’oreille interne, utiles à l’équilibre.', 'Quand les cristaux s’arrêtent, le vertige s’arrête. C’est pourquoi une crise dure en général moins d’une minute.', 'Au cabinet, le médecin tourne votre tête et votre corps étape par étape et attend à chaque fois. C’est la manœuvre d’Epley.'],
  endTitle: 'Les trois niveaux sont réussis !', total: 'Total des étoiles', share: 'Partager le résultat', shareText: 'J’ai remis les cristaux de l’oreille à leur place. Mes étoiles :', copied: 'Copié.', restart: 'Rejouer depuis le début',
  story: [
    { title: 'Que se passe-t-il vraiment ?', text: 'L’oreille interne contient de minuscules cristaux qui perçoivent la gravité. Si certains se détachent et glissent dans un canal semi-circulaire, ils entraînent le liquide du canal à chaque mouvement de tête. Le cerveau comprend « je tourne » et les yeux tressautent. Ce vertige bref, qui survient en se retournant dans le lit ou en levant la tête, s’appelle vertige positionnel paroxystique bénin (VPPB).' },
    { title: 'Le jeu est-il proche de la réalité ?', text: 'Il est vrai que les cristaux glissent avec la gravité, qu’un mouvement rapide aggrave le vertige et qu’attendre aide. Mais le médecin ne fait pas tourner la tête comme une roue : il suit le même trajet en quelques étapes, en tournant la tête et le corps sur le côté. La plupart des patients vont mieux après une ou quelques séances.' },
  ],
  article: 'Lire l’article sur le vertige →',
  note: { title: 'Ce jeu n’est pas un traitement', text: 'Seul un examen montre quelle oreille et quel canal sont touchés. Une manœuvre faite pour la mauvaise oreille ou le mauvais canal ne sert à rien et peut aggraver la gêne. N’essayez pas sur vous-même ce que vous avez fait dans le jeu.' },
  urgent: { title: 'Allez aux urgences ou appelez le 112 (ou le numéro local) en cas de', text: 'Vertige avec vision double ou perte de vision, perte d’audition, difficulté à parler, faiblesse ou engourdissement d’un bras ou d’une jambe, ou mal de tête plus fort que tous ceux que vous avez connus.' },
};

export default t;
