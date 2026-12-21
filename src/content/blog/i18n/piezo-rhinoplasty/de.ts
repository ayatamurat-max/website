import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Piezo-Rhinoplastik: Was sie verändert und was nicht",
  description: "Was ist eine Piezo- oder Ultraschall-Rhinoplastik, gibt es weniger Blutergüsse, wird das Ergebnis besser? Ein HNO-Chirurg erklärt, was Studien zeigen und was nicht.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Piezo ist ein Gerät, das den Nasenknochen mit Ultraschallschwingungen schneidet und formt. Es ist nicht der Name einer Operation, sondern ein Werkzeug für den knöchernen Teil. Ich setze es bei den meisten Rhinoplastiken zusammen mit der offenen Technik ein. Was man davon erwarten kann, hat aber Grenzen." },
    { type: 'h2', text: "Was macht Piezo?" },
    { type: 'p', text: "Klassisch wird der Knochen mit feinen Meißeln, den Osteotomen, durchtrennt und mit einer Raspel geglättet. Die Piezo-Spitze schneidet mit winzigen Schwingungen. Sie wirken auf hartes Gewebe und verletzen das weiche Gewebe daneben seltener." },
    { type: 'p', text: "Für den Chirurgen liegt der eigentliche Unterschied in der Kontrolle: Man sieht, wo der Schnitt liegt und wohin er führt." },
    { type: 'h2', text: "Was sagen die Studien?" },
    { type: 'p', text: "Eine Auswertung von 2024 fasste 12 randomisierte Studien zusammen: 292 Eingriffe mit Piezo gegenüber 338 mit klassischer Technik. In der Piezo-Gruppe war die Schwellung am 2. und 7. Tag geringer. Ältere Übersichten weisen bei Blutergüssen und Schmerzen in dieselbe Richtung." },
    { type: 'p', text: "Beachten Sie, worum es dabei geht: um die erste Woche. Das Werkzeug für den Knochen entscheidet nicht allein, wie die Nase nach einem Jahr aussieht." },
    { type: 'h2', text: "Was ändert Piezo nicht?" },
    {
      type: 'ul',
      items: [
        "Es formt die Nasenspitze nicht. Sie besteht aus Knorpel, dort zählen Nähte und Stütze.",
        "Es macht dicke Haut nicht dünner.",
        "Es korrigiert allein weder eine schiefe Scheidewand noch ein Atemproblem.",
        "Es macht aus einem schlechten Plan keinen guten.",
        "Es verkürzt nicht die gesamte Heilung. Die Schwellung der Spitze geht weiterhin über Monate zurück.",
      ],
    },
    { type: 'callout', text: "Entscheidend ist der Plan, nicht der Name des Werkzeugs." },
    { type: 'h2', text: "Braucht jede Nase Piezo?" },
    { type: 'p', text: "Nein. Muss am Knochen nichts getan werden, etwa wenn nur die Spitze korrigiert wird, bringt Piezo wenig. Bei Höcker, breiten Knochen oder schiefem Nasenrücken ist ein kontrollierter Schnitt nützlich." },
    { type: 'h2', text: "Bekomme ich Blutergüsse?" },
    { type: 'p', text: "Möglich, aber nicht zwingend. In meiner Praxis haben die meisten Patienten keine deutlichen Blutergüsse. Blutverdünner, manche Nahrungsergänzungsmittel und Rauchen können das ändern. Sagen Sie deshalb alles, was Sie einnehmen." },
    { type: 'h2', text: "Was sollten Sie fragen?" },
    { type: 'p', text: "Statt „Arbeiten Sie mit Piezo?“ fragen Sie besser: „Was planen Sie am Knochen meiner Nase, und warum?“ Die zweite Antwort sagt Ihnen viel mehr. Den allgemeinen Verlauf beschreibt der Artikel [Heilung Woche für Woche](/blog/rhinoplasty-recovery-timeline)." },
    { type: 'h2', text: "Quellen" },
    {
      type: 'ul',
      items: [
        "Piezochirurgie und klassische Osteotomie: Metaanalyse randomisierter Studien, Journal of Clinical Medicine, 2024. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11242129/",
        "Tsikopoulos A. et al. Piezoelectric or Conventional Osteotomy in Rhinoplasty? ORL, 2020. https://doi.org/10.1159/000506707",
      ],
    },
  ],
};

export default t;
