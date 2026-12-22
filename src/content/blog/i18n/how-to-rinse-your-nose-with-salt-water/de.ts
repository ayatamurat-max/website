import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Nase mit Salzwasser spülen: Rezept und Anleitung",
  description: "Wie viel Salz gehört in die Nasenspülung, braucht man Natron, wie oft spülen? Ein HNO-Chirurg erklärt Mischung, Schritte und wann Sie nicht spülen sollten.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Die kurze Antwort: 1½ gestrichene Teelöffel feines jodfreies Salz und ein halber gestrichener Teelöffel Natron auf 1 Liter (1000 ml) abgekochtes, lauwarmes Wasser. Das ergibt eine nahezu isotonische Lösung, ähnlich konzentriert wie die Körperflüssigkeiten. Die Einzelheiten zählen, denn meist brennt nicht die Spülung, sondern die falsche Menge." },
    { type: 'h2', text: "Das Rezept" },
    {
      type: 'ul',
      items: [
        "In 1 Liter (1000 ml) abgekochtes, lauwarmes Wasser 1½ gestrichene Teelöffel (je 5 ml) feines jodfreies Salz ohne Zusätze (etwa 9 g) und einen halben gestrichenen Teelöffel Natron (etwa 2 g) geben und rühren, bis alles gelöst ist.",
        "Die Spülflasche mit diesem Wasser füllen. Den Rest in einem sauberen, geschlossenen Gefäß aufbewahren, am selben Tag verbrauchen und Übriges wegschütten.",
        "Manche veröffentlichten Rezepte sind stärker und können mehr brennen. Brennt auch diese Mischung, nehmen Sie beim nächsten Mal etwas weniger Salz.",
      ],
    },
    { type: 'p', text: "Ein Teelöffel meint hier einen Messlöffel mit 5 ml. Löffel sind verschieden groß, eine Küchenwaage ist genauer. Wenn Sie unsicher sind, nehmen Sie fertige Beutel aus der Apotheke, dann entfällt das Messen." },
    { type: 'h2', text: "Welches Wasser?" },
    { type: 'p', text: "Kein Wasser direkt aus dem Hahn. Verwenden Sie destilliertes, steriles oder abgekochtes und abgekühltes Wasser. Es ist selten, aber Keime im Leitungswasser können über die Nase eine schwere Infektion auslösen. Alle Möglichkeiten, auch Flaschenwasser, vergleiche ich in [welches Wasser für die Nasenspülung](/blog/which-water-for-nasal-rinse)." },
    { type: 'h2', text: "Schritt für Schritt" },
    {
      type: 'steps',
      items: [
        { title: "Hände waschen, Flasche vorbereiten", text: "Geeignet sind Nasendusche, Nasenkännchen oder eine große Spritze ohne Nadel." },
        { title: "Über das Waschbecken beugen", text: "Kopf leicht zur Seite drehen, Mund offen halten und durch den Mund atmen." },
        { title: "Sanft ins obere Nasenloch geben", text: "Das Wasser kommt aus dem anderen Nasenloch oder dem Mund. Nicht fest drücken." },
        { title: "Andere Seite spülen", text: "Für jede Seite die Hälfte des Wassers in der Flasche." },
        { title: "Sanft schnäuzen", text: "Eine Seite nach der anderen, ohne Druck. Kräftiges Schnäuzen kann Wasser zum Ohr drücken." },
        { title: "Flasche reinigen", text: "Mit abgekochtem oder destilliertem Wasser ausspülen und an der Luft trocknen." },
      ],
    },
    { type: 'h2', text: "Wie oft?" },
    { type: 'p', text: "Ein- bis zweimal täglich genügt den meisten, solange Beschwerden bestehen. Wer ein Medikamentenspray nutzt, spült zuerst und sprüht danach." },
    { type: 'callout', text: "Eine Spülung soll sanft sein. Laufen die Ohren zu, ist der Druck zu hoch." },
    { type: 'h2', text: "Wann nicht spülen oder vorher fragen?" },
    {
      type: 'ul',
      items: [
        "Ist die Nase ganz verstopft und kein Wasser kommt durch, nichts erzwingen.",
        "Bei Ohrenschmerzen oder einer Ohrentzündung pausieren.",
        "Nach einer frischen Nasenoperation warten, bis Ihr Chirurg es erlaubt.",
        "Bei kleinen Kindern Menge und Methode ärztlich erfragen.",
      ],
    },
    { type: 'p', text: "Dauern Beschwerden länger als 10 Tage oder bestehen hohes Fieber, starke Gesichtsschmerzen oder eine Schwellung am Auge, verlieren Sie keine Zeit mit Spülen, sondern lassen Sie sich untersuchen." },
    { type: 'h2', text: "Quellen" },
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
