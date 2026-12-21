import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Preservation or Structural Rhinoplasty: Which Suits Which Nose?",
  description: "What is preservation rhinoplasty, how does it differ from the structural method and is one better? An ENT surgeon on the evidence and on choosing the right approach.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Patients now come to the consultation with the name of a technique: “I want preservation rhinoplasty.” That is understandable, because “preservation” sounds good. But these are not a good and a bad method; they are two solutions for different noses." },
    { type: 'h2', text: "What is the difference?" },
    { type: 'p', text: "Think of a nose with a hump as the roof of a house. In the structural method the top of the roof is taken down, and then the open part is closed and supported again. In the preservation method the top is left alone; a thin strip is removed underneath and the whole roof is lowered in one piece." },
    { type: 'p', text: "That is the attraction of preservation: the natural surface of the bridge is not disturbed." },
    { type: 'h2', text: "What do the studies say?" },
    { type: 'p', text: "A 2025 analysis of 753 patients found higher satisfaction with appearance after dorsal preservation. A 2026 review reports that this early difference disappears at 12 – 18 months, when both methods give similar results. No clear advantage for breathing has been shown either." },
    { type: 'callout', text: "The result is not decided by the name of the method but by whether it fits your nose." },
    { type: 'h2', text: "Who may suit preservation?" },
    {
      type: 'ul',
      items: [
        "People having their first operation",
        "A smooth bridge with a moderate hump",
        "A nose in or close to the midline",
      ],
    },
    { type: 'h2', text: "When does the structural method come first?" },
    {
      type: 'ul',
      items: [
        "Marked crookedness or an old fracture",
        "An irregular bridge",
        "Thick skin that needs strong support",
        "Revision surgery",
        "Weak or collapsing side walls",
      ],
    },
    { type: 'p', text: "Many noses are treated with a mixture: the bridge is preserved and the tip is supported structurally. “One or the other” is often the wrong question." },
    { type: 'h2', text: "What are the limits?" },
    { type: 'p', text: "After preservation some of the hump may return and crookedness may not be fully corrected. After the structural method there may be irregularities or narrowing in the middle part. Both can need revision." },
    { type: 'h2', text: "Which method do I use?" },
    { type: 'p', text: "I do not perform preservation rhinoplasty. I work with the structural method, mostly with the open technique and [piezo](/blog/piezo-rhinoplasty). If I think at the examination that your nose suits preservation better, I will tell you, and you should then hear the opinion of a surgeon who does it regularly." },
    { type: 'h2', text: "What should you ask?" },
    {
      type: 'steps',
      items: [
        { title: "Is my bridge suitable for preservation?", text: "The examination answers this, sometimes with imaging." },
        { title: "What will you do if this technique does not work?", text: "Plans can change during surgery. The surgeon should have a second way." },
        { title: "What should I see after a year?", text: "Talk about the first year, not the first month." },
      ],
    },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Preservation versus conventional rhinoplasty: systematic review, Frontiers in Surgery, 2026. https://www.frontiersin.org/journals/surgery/articles/10.3389/fsurg.2026.1788643/full",
        "Patient-reported outcomes of dorsal preservation versus conventional hump reduction: meta-analysis, Aesthetic Plastic Surgery, 2025. https://scholars.duke.edu/publication/1673161",
        "Randomised comparison of preservation and structural rhinoplasty (34 patients). https://pubmed.ncbi.nlm.nih.gov/36302983/",
      ],
    },
  ],
};

export default t;
