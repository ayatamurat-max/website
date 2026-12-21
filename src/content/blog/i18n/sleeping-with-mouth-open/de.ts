import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Mit offenem Mund schlafen: Liegt es an der Nase?",
  description: "Warum schlafe ich mit offenem Mund und wache mit trockenem Mund auf? Verstopfte Nase, schiefe Scheidewand, Allergie, Rachenmandel und Schlafapnoe, erklärt vom HNO-Chirurgen.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Wenn Sie mit trockenem Mund aufwachen, das Kissen feucht ist oder Sie hören „Du schläfst mit offenem Mund“, lohnt zuerst der Blick in die Nase. Im Schlaf ist die Nasenatmung der natürliche Weg; der Mund öffnet sich meist, wenn die Nase nicht reicht." },
    { type: 'h2', text: "Warum ist die Nase nachts stärker verstopft?" },
    { type: 'p', text: "Im Liegen füllen sich die Gefäße in der Nase, und die Schleimhaut schwillt an. Ist eine Seite ohnehin eng, bleibt vielleicht kein freier Weg, wenn die untere Seite zugeht. Eine Nase, die tagsüber genügt, reicht dann nachts nicht." },
    { type: 'h2', text: "Die häufigsten Ursachen" },
    {
      type: 'ul',
      items: [
        "Schiefe Nasenscheidewand: Meist ist immer dieselbe Seite zu.",
        "Allergie: Niesen, Juckreiz, stärker in bestimmten Jahreszeiten oder bei Staub.",
        "Langer Gebrauch abschwellender Sprays: siehe [Nasenspray-Abhängigkeit](/blog/nasal-spray-addiction).",
        "Dauerhaft geschwollene Nasenmuscheln.",
        "Große Rachen- und Gaumenmandeln bei Kindern.",
        "Schwache Nasenklappe: Der Nasenflügel fällt beim Einatmen ein.",
      ],
    },
    { type: 'p', text: "Öffnet sich der Mund trotz freier Nase, können Rückenlage, Kieferform oder Gewohnheit mitspielen." },
    { type: 'h2', text: "Wenn Sie auch schnarchen" },
    { type: 'p', text: "Schnarchen und Schlafapnoe sind nicht dasselbe. Hat jemand Atemaussetzer gesehen, wachen Sie mit Erstickungsgefühl auf, haben Sie morgens Kopfschmerzen oder sind Sie tagsüber sehr müde, sollte der Schlaf untersucht werden. Eine verstopfte Nase fördert Mundatmung und Schnarchen, aber eine freie Nase allein behandelt nicht jede Schlafapnoe." },
    { type: 'callout', text: "Bevor Sie den Mund zukleben, finden Sie heraus, warum die Nase verstopft ist. Mundpflaster sind bei verstopfter Nase oder Schlafapnoe riskant." },
    { type: 'p', text: "Mehr dazu unter [Mundtaping](/blog/mouth-taping-sleep)." },
    { type: 'h2', text: "Was können Sie selbst versuchen?" },
    {
      type: 'steps',
      items: [
        { title: "Eine Woche Notizen machen", text: "Welche Seite ist zu, in welcher Lage, ist der Mund morgens trocken?" },
        { title: "Nase mit Salzwasser spülen", text: "Vor dem Schlafen, mit dem richtigen Wasser." },
        { title: "Kopfteil höher, Seitenlage", text: "Das hilft manchen." },
        { title: "Weniger Alkohol und späte schwere Mahlzeiten", text: "Beides kann Schnarchen verstärken." },
      ],
    },
    { type: 'h2', text: "Wann zur Untersuchung?" },
    { type: 'p', text: "Wenn es länger als einige Wochen dauert, immer dieselbe Seite zu ist oder eines der Apnoe-Zeichen zutrifft. Wir schauen in die Nase, bei Bedarf mit dem Endoskop. Ist die Scheidewand deutlich verbogen, sprechen wir über eine [Septumplastik](/septoplasti); bei Allergie kommen zuerst Medikamente. Der [kurze Fragebogen](/araclar/nefes-testi) zeigt, welches Muster zu Ihnen passt." },
    { type: 'p', text: "Bei Kindern kann ständige Mundatmung die Entwicklung von Zähnen und Gesicht beeinflussen. Lassen Sie eine HNO-Untersuchung machen, statt auf das „Auswachsen“ zu warten." },
    { type: 'h2', text: "Quellen" },
    {
      type: 'ul',
      items: [
        "Nasal obstruction in snoring and obstructive sleep apnea: Übersicht. https://pubmed.ncbi.nlm.nih.gov/9809490/",
        "MSD Manual. Snoring. https://www.msdmanuals.com/en-jp/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring",
      ],
    },
  ],
};

export default t;
