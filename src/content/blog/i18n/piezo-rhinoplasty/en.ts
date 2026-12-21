import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Piezo Rhinoplasty: What It Changes and What It Does Not",
  description: "What is piezo (ultrasonic) rhinoplasty, does it reduce bruising and swelling, and is the result better? An ENT surgeon on what the studies show and what they do not.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "Piezo is a device that cuts and shapes the nasal bones with ultrasonic vibration. It is not the name of an operation; it is a tool for the bone stage. I use it together with the open technique in most of my rhinoplasties, but there is a limit to what you can expect from it." },
    { type: 'h2', text: "What does piezo do?" },
    { type: 'p', text: "In the traditional method the bone is cut with fine chisels called osteotomes and smoothed with a rasp. A piezo tip cuts bone with very small vibrations. They work on hard tissue and are less likely to injure the soft tissue around it." },
    { type: 'p', text: "For the surgeon the real difference is control: you can see where the cut is and where it is going." },
    { type: 'h2', text: "What do the studies say?" },
    { type: 'p', text: "A 2024 analysis combined 12 randomised trials and compared 292 cases operated with piezo with 338 operated in the conventional way. Swelling was lower in the piezo group on days 2 and 7. Earlier reviews point in the same direction for bruising and pain." },
    { type: 'p', text: "Note what this is about: the first week. The tool used to cut the bone does not decide on its own how the nose looks a year later." },
    { type: 'h2', text: "What does piezo not change?" },
    {
      type: 'ul',
      items: [
        "It does not shape the tip. The tip is cartilage, and there sutures and support do the work.",
        "It does not make thick skin thinner.",
        "It does not correct a deviated septum or a breathing problem by itself.",
        "It does not turn a poor plan into a good one.",
        "It does not shorten the whole recovery. Swelling of the tip still settles over months.",
      ],
    },
    { type: 'callout', text: "What matters is the plan, not the name of the tool." },
    { type: 'h2', text: "Does every nose need it?" },
    { type: 'p', text: "No. If nothing needs to be done to the bone, for example when only the tip is corrected, piezo adds little. With a hump, wide bones or a crooked bridge, a controlled cut is useful." },
    { type: 'h2', text: "Will I have bruising?" },
    { type: 'p', text: "You may, but it is not a rule. In my own practice most patients have no marked bruising. Blood thinners, some supplements and smoking can change that, so tell your surgeon everything you take." },
    { type: 'h2', text: "What should you ask your surgeon?" },
    { type: 'p', text: "Instead of “Do you use piezo?”, ask “What do you plan to do to the bone in my nose, and why?” The answer to the second question tells you far more. For the general course of healing, see [recovery week by week](/blog/rhinoplasty-recovery-timeline)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Piezosurgery versus conventional osteotomy: meta-analysis of randomised trials, Journal of Clinical Medicine, 2024. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11242129/",
        "Tsikopoulos A. et al. Piezoelectric or Conventional Osteotomy in Rhinoplasty? ORL, 2020. https://doi.org/10.1159/000506707",
      ],
    },
  ],
};

export default t;
