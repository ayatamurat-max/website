import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "How Reliable Are 3D and AI Simulations for Rhinoplasty?",
  description: "Does a nose job simulation show the real result, and are phone apps and AI images useful? What the studies say, and an ENT surgeon’s view.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "A simulation is not a promise; it is a tool for conversation. Used well, it helps you explain what you want. Used badly, it turns a nose that cannot be reached into the goal." },
    { type: 'h2', text: "Three different things with one name" },
    {
      type: 'ul',
      items: [
        "A simulation during the consultation: the surgeon shows changes on your own face, within what can be done.",
        "3D scanning systems: they work with measurements on a three-dimensional image of your face.",
        "Phone apps and AI filters: they produce an attractive face and know nothing about your cartilage or skin.",
      ],
    },
    { type: 'p', text: "The first two relate to a surgical plan. The third is entertainment." },
    { type: 'h2', text: "What do the studies say?" },
    { type: 'p', text: "In a 2025 study of 38 patients, the closer the 3D simulation was to the real result, the more satisfied the patients were. The study is small and looks back in time; it shows a link, not a cause." },
    { type: 'p', text: "In an older study three ENT specialists compared simulations with real results and rated overall accuracy at 86%. In the same study patients with and without a simulation were equally satisfied." },
    { type: 'p', text: "So a simulation can be quite close, but on its own it does not make a happier patient." },
    { type: 'h2', text: "What can a simulation not show?" },
    {
      type: 'ul',
      items: [
        "How your skin will settle on the new framework",
        "How long swelling will last",
        "How scar tissue will develop",
        "How you will breathe",
      ],
    },
    { type: 'callout', text: "On a screen the nose stands still. A real nose breathes, smiles and changes for a year." },
    { type: 'h2', text: "How should you use it?" },
    {
      type: 'steps',
      items: [
        { title: "Talk about direction, not a target", text: "Not “exactly this” but “reduce the hump about this much”." },
        { title: "Ask your surgeon", text: "“Which part of this picture is not possible with my nose?” That answer is the most useful one." },
        { title: "Bring app images, but explain them", text: "Say what you like about them; the image itself is not a plan." },
      ],
    },
    { type: 'h2', text: "Why is there no “see your new nose” tool on this site?" },
    { type: 'p', text: "Because an image made without examining you has no medical meaning, and your photo is personal data. You can fill in the [pre-assessment form](/araclar/on-degerlendirme) instead. What I think about AI faces is in [this article](/blog/ai-face-rhinoplasty-consultation)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Three-dimensional simulation accuracy and patient satisfaction with rhinoplasty (38 patients), 2025. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12493035/",
        "Accuracy of preoperative computer simulation in rhinoplasty. https://pubmed.ncbi.nlm.nih.gov/25158684",
      ],
    },
  ],
};

export default t;
