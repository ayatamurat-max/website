import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Revision Rhinoplasty: When, Why and for Whom?",
  description: "Unhappy after a nose job? How long to wait, when revision rhinoplasty makes sense, why it is harder than the first operation and where the cartilage comes from.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "If you look in the mirror after nose surgery and think “it should not be like this”, the first question is not who can fix it but when to decide. The nose you see in month six is often not the final one." },
    { type: 'h2', text: "Why wait at least 12 months?" },
    { type: 'p', text: "Swelling of the tip lasts for months and, with thick skin, can last more than a year. In a swollen nose both a small excess and a small gap can mislead you. A second operation on tissue that has not softened also leaves more scar. That is why most surgeons wait at least a year after the first operation." },
    { type: 'p', text: "Some things should not wait: increasing pain, fever, fast swelling on one side, bleeding that does not stop or a blow to the nose. Those need an examination now, not a revision later." },
    { type: 'h2', text: "How often is it needed?" },
    { type: 'p', text: "Published figures are usually between 5 and 15%. A study of more than 175,000 patients found that 3.1% had another operation after a first septorhinoplasty, and 11% after a revision. So the chance of needing a third operation is higher than the chance of needing a second. That is a good reason not to rush." },
    { type: 'h2', text: "The most common reasons" },
    {
      type: 'ul',
      items: [
        "A hump that remains or returns, or irregularities on the bridge",
        "A drooping or uneven tip",
        "A nose that is still crooked",
        "Collapse because too much tissue was removed",
        "Difficulty breathing: most people who ask for revision have a problem with both shape and breathing",
      ],
    },
    { type: 'h2', text: "Why is it harder than the first operation?" },
    { type: 'p', text: "The tissue layers are stuck together, the blood supply of the skin has changed and, above all, building material is missing. The septal cartilage used the first time may no longer be enough. Then cartilage is taken from the ear or a rib for support." },
    { type: 'callout', text: "In a revision the work is usually not taking away but putting back." },
    { type: 'h2', text: "What should you bring to the consultation?" },
    {
      type: 'steps',
      items: [
        { title: "The first operation report", text: "Which technique was used, was cartilage taken? You can ask the hospital for it." },
        { title: "Old photos", text: "Before surgery, in the first month and now." },
        { title: "Your complaint in one sentence", text: "Not “I do not like it” but “the tip looks low from the left” or “I cannot breathe on the right”." },
      ],
    },
    { type: 'h2', text: "When do I advise against it?" },
    { type: 'p', text: "If the flaw is very small and the risk is greater than the gain, if the wish does not match the anatomy, or if it is simply too early, waiting is the better decision. That is not pleasant to hear, but a second operation is harder to undo than the first." },
    { type: 'p', text: "If you are planning your first operation, you can read the risks in the [rhinoplasty consent form](/belgeler/onam-formlari/rinoplasti)." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Revision rate and risk factors in septorhinoplasty (175,842 patients), JAMA Facial Plastic Surgery, 2016. https://journals.sagepub.com/doi/full/10.1001/jamafacial.2015.2194",
        "Predictive factors for revision rhinoplasty. https://pmc.ncbi.nlm.nih.gov/articles/PMC6191217",
        "Differences between primary and revision rhinoplasty. https://pubmed.ncbi.nlm.nih.gov/34270514/",
      ],
    },
  ],
};

export default t;
