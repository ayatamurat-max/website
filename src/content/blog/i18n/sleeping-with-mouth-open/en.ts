import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Sleeping with Your Mouth Open: Is Your Nose the Reason?",
  description: "Why do I sleep with my mouth open and wake with a dry mouth? Blocked nose, deviated septum, allergy, adenoids and sleep apnoea, explained by an ENT surgeon.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "If you wake with a dry mouth, find a damp pillow or hear “you sleep with your mouth open”, the first place to look is the nose. Breathing through the nose is the natural route during sleep; the mouth usually opens when the nose is not enough." },
    { type: 'h2', text: "Why does the nose block more at night?" },
    { type: 'p', text: "When you lie down, the blood vessels inside the nose fill and the lining swells. In a nose with one narrow side there may be no open route left when the lower side closes. A nose that copes by day may not be enough at night." },
    { type: 'h2', text: "The most common causes" },
    {
      type: 'ul',
      items: [
        "A deviated septum: usually the same side is always blocked.",
        "Allergy: sneezing, itching, worse in certain seasons or with dust.",
        "Long use of a decongestant spray: see [nasal spray addiction](/blog/nasal-spray-addiction).",
        "Turbinates that stay swollen.",
        "Large adenoids and tonsils in children.",
        "A weak nasal valve: the side of the nose falls in as you breathe in.",
      ],
    },
    { type: 'p', text: "If your mouth opens although your nose is clear, sleeping on your back, the shape of the jaw or habit can also play a part." },
    { type: 'h2', text: "If you also snore" },
    { type: 'p', text: "Snoring and sleep apnoea are not the same. If someone has seen your breathing stop, if you wake up choking, or have morning headaches or strong daytime sleepiness, you need a sleep assessment. A blocked nose adds to mouth breathing and snoring, but opening the nose alone does not treat every sleep apnoea." },
    { type: 'callout', text: "Before you tape your mouth, find out why your nose is blocked. Mouth tape is risky for someone with a blocked nose or sleep apnoea." },
    { type: 'p', text: "More about this in [mouth taping](/blog/mouth-taping-sleep)." },
    { type: 'h2', text: "What can you try at home?" },
    {
      type: 'steps',
      items: [
        { title: "Keep notes for a week", text: "Which side is blocked, in which position, and is your mouth dry in the morning?" },
        { title: "Rinse your nose with salt water", text: "Before bed, and with the right water." },
        { title: "Raise the head of the bed and sleep on your side", text: "This helps some people." },
        { title: "Cut down on alcohol and heavy late meals", text: "Both can make snoring worse." },
      ],
    },
    { type: 'h2', text: "When should you be examined?" },
    { type: 'p', text: "If it lasts more than a few weeks, if the same side is always blocked or if you have one of the signs of apnoea above. We look inside the nose, with an endoscope if needed. If the septum is clearly bent we talk about [septoplasty](/septoplasti); if it is allergy, medicines come first. The [short questionnaire](/araclar/nefes-testi) shows which pattern fits you." },
    { type: 'p', text: "In children, constant mouth breathing can affect the development of the teeth and face. Have an ENT examination rather than waiting for them to grow out of it." },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Nasal obstruction in snoring and obstructive sleep apnea: review. https://pubmed.ncbi.nlm.nih.gov/9809490/",
        "MSD Manual. Snoring. https://www.msdmanuals.com/en-jp/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring",
      ],
    },
  ],
};

export default t;
