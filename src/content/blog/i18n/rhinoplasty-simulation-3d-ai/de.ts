import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Wie zuverlässig sind 3D- und KI-Simulationen vor der Nasenkorrektur?",
  description: "Zeigt eine Nasen-Simulation das echte Ergebnis, sind Apps und KI-Bilder nützlich? Was Studien sagen und wie ein HNO-Chirurg das einschätzt.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Eine Simulation ist kein Versprechen, sondern ein Hilfsmittel für das Gespräch. Gut genutzt, hilft sie Ihnen zu erklären, was Sie möchten. Schlecht genutzt, macht sie eine unerreichbare Nase zum Ziel." },
    { type: 'h2', text: "Drei verschiedene Dinge unter einem Namen" },
    {
      type: 'ul',
      items: [
        "Simulation in der Sprechstunde: Der Chirurg zeigt an Ihrem Gesicht, was im Rahmen des Möglichen liegt.",
        "3D-Scan-Systeme: Sie messen an einem dreidimensionalen Bild Ihres Gesichts.",
        "Handy-Apps und KI-Filter: Sie erzeugen ein schönes Gesicht und wissen nichts über Ihren Knorpel oder Ihre Haut.",
      ],
    },
    { type: 'p', text: "Die ersten beiden haben mit einem OP-Plan zu tun. Das dritte ist Unterhaltung." },
    { type: 'h2', text: "Was sagen die Studien?" },
    { type: 'p', text: "In einer Studie von 2025 mit 38 Patienten waren diese umso zufriedener, je näher die 3D-Simulation am echten Ergebnis lag. Die Studie ist klein und rückblickend; sie zeigt einen Zusammenhang, keine Ursache." },
    { type: 'p', text: "In einer älteren Studie verglichen drei HNO-Fachärzte Simulation und Ergebnis und bewerteten die Genauigkeit insgesamt mit 86 %. Patienten mit und ohne Simulation waren dort gleich zufrieden." },
    { type: 'p', text: "Eine Simulation kann also recht nah liegen, macht allein aber nicht zufriedener." },
    { type: 'h2', text: "Was kann sie nicht zeigen?" },
    {
      type: 'ul',
      items: [
        "Wie sich Ihre Haut auf das neue Gerüst legt",
        "Wie lange die Schwellung bleibt",
        "Wie sich Narbengewebe entwickelt",
        "Wie Sie atmen werden",
      ],
    },
    { type: 'callout', text: "Auf dem Bildschirm steht die Nase still. Eine echte Nase atmet, lacht und verändert sich ein Jahr lang." },
    { type: 'h2', text: "Wie nutzt man sie richtig?" },
    {
      type: 'steps',
      items: [
        { title: "Über die Richtung sprechen, nicht über ein Zielbild", text: "Nicht „genau so“, sondern „der Höcker etwa so viel kleiner“." },
        { title: "Fragen Sie den Chirurgen", text: "„Welcher Teil dieses Bildes ist bei meiner Nase nicht möglich?“ Das ist die nützlichste Antwort." },
        { title: "App-Bilder mitbringen, aber erklären", text: "Sagen Sie, was Ihnen daran gefällt; das Bild selbst ist kein Plan." },
      ],
    },
    { type: 'h2', text: "Warum gibt es hier kein „Neue Nase ansehen“?" },
    { type: 'p', text: "Weil ein Bild ohne Untersuchung keine medizinische Bedeutung hat und Ihr Foto zu den persönlichen Daten gehört. Füllen Sie stattdessen den [Fragebogen zur Ersteinschätzung](/araclar/on-degerlendirme) aus. Was ich über KI-Gesichter denke, steht in [diesem Artikel](/blog/ai-face-rhinoplasty-consultation)." },
    { type: 'h2', text: "Quellen" },
    {
      type: 'ul',
      items: [
        "Genauigkeit von 3D-Simulationen und Zufriedenheit nach Rhinoplastik (38 Patienten), 2025. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12493035/",
        "Genauigkeit präoperativer Computersimulation. https://pubmed.ncbi.nlm.nih.gov/25158684",
      ],
    },
  ],
};

export default t;
