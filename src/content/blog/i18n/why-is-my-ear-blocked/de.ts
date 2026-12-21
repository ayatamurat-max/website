import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Warum ist mein Ohr verstopft? Ohrenschmalz, Flüssigkeit oder Hörsturz",
  description: "Was steckt hinter einem verstopften Ohr, was hilft zu Hause, was sollte man lassen? So unterscheiden Sie Ohrenschmalz, Flüssigkeit, Druck nach dem Flug und den Hörsturz.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Die meisten Ursachen sind harmlos: Ohrenschmalz, eine Erkältung, ein Flug. Dasselbe Gefühl kann aber auch ein Notfall sein. Deshalb zuerst die Frage: Hat Ihr Gehör plötzlich nachgelassen?" },
    { type: 'callout', text: "Hat das Gehör auf einem Ohr plötzlich oder innerhalb weniger Tage nachgelassen, warten Sie nicht. Halten Sie es nicht für Ohrenschmalz. Gehen Sie noch am selben Tag in eine HNO-Praxis oder Notaufnahme." },
    { type: 'p', text: "Warum frühe Behandlung zählt, steht im Artikel [plötzlicher Hörverlust](/blog/sudden-hearing-loss)." },
    { type: 'h2', text: "Mögliche Ursachen nach Beschwerden" },
    {
      type: 'ul',
      items: [
        "Langsam zunehmendes Völlegefühl, Jucken, schlimmer nach dem Duschen: möglicherweise Ohrenschmalz.",
        "Bei oder nach einer Erkältung, Knacken beim Schlucken: Druck oder Flüssigkeit im Mittelohr.",
        "Nach Flug oder Tauchgang: Der Druck hat sich vielleicht nicht ausgeglichen.",
        "Schmerzen, Ausfluss, Berührung tut weh: Entzündung des äußeren Gehörgangs oder Mittelohrs.",
        "Zusammen mit Ohrgeräusch und Schwindel: Das Innenohr muss untersucht werden.",
        "Verändert sich beim Kauen: Es kann vom Kiefergelenk kommen.",
      ],
    },
    { type: 'h2', text: "Wenn es Ohrenschmalz ist" },
    { type: 'p', text: "Normalerweise wandert es von selbst nach außen. Wattestäbchen schieben es hinein und drücken es fest. Erweichende Tropfen helfen den meisten. Für Ohrkerzen oder Ohrsauger gibt es keinen Wirkungsnachweis. Bei einem Loch im Trommelfell, einem Paukenröhrchen, Schmerzen oder Ausfluss vor dem Tropfen nachfragen. Mehr dazu: [Ohrenschmalz und Wattestäbchen](/blog/earwax-cotton-swabs)." },
    { type: 'h2', text: "Wenn es Flüssigkeit oder Druck ist" },
    { type: 'p', text: "Nach einer Erkältung vergeht das Gefühl meist innerhalb von Wochen. Schlucken, Kaugummi und Gähnen helfen. Nase zuhalten und ganz sanft pusten ist erlaubt, nie mit Kraft." },
    { type: 'p', text: "Bei Erwachsenen muss einseitige Flüssigkeit, die wochenlang bleibt, untersucht werden. Sehr selten steckt eine Wucherung hinter der Nase dahinter, und dieser Bereich ist nur mit dem Endoskop zu sehen." },
    { type: 'h2', text: "Bei Kindern" },
    { type: 'p', text: "Ein Kind sagt nicht unbedingt „Mein Ohr ist zu“. Es stellt den Fernseher lauter, reagiert nicht auf Zuruf oder wirkt in der Schule abwesend. Flüssigkeit im Mittelohr verschwindet meist innerhalb von 3 Monaten; dauert es länger, sind Hörtest und Kontrolle nötig." },
    { type: 'h2', text: "Wann zum Arzt?" },
    {
      type: 'steps',
      items: [
        { title: "Heute", text: "Plötzlicher Hörverlust, starker Schwindel, hängendes Gesicht, Schwellung hinter dem Ohr mit Fieber." },
        { title: "In den nächsten Tagen", text: "Schmerzen, Ausfluss, zunehmend schlechteres Hören." },
        { title: "In diesem Monat", text: "Völlegefühl länger als drei Wochen, wiederkehrendes Ohrenschmalz, neues Ohrgeräusch." },
      ],
    },
    { type: 'h2', text: "Quellen" },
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
