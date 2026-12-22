import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "How to Rinse Your Nose with Salt Water: Recipe and Steps",
  description: "How much salt for a nasal rinse, do you need baking soda, how often should you do it? An ENT surgeon explains the recipe, the steps and when not to rinse.",
  readMinutes: 3,
  body: [
    { type: 'p', text: "The short answer: 1½ level teaspoons of fine iodide-free salt and half a level teaspoon of baking soda in 1 litre (1000 ml) of water that has been boiled and cooled to lukewarm. This gives a nearly isotonic solution, close to the concentration of body fluids. The details matter, because what burns is usually not the rinse but the wrong amount." },
    { type: 'h2', text: "The recipe" },
    {
      type: 'ul',
      items: [
        "To 1 litre (1000 ml) of boiled, lukewarm water add 1½ level teaspoons (5 ml each) of fine iodide-free salt without additives (about 9 g) and half a level teaspoon of baking soda (about 2 g). Stir until dissolved.",
        "Fill your rinse bottle from this water. Keep the rest in a clean, closed container, use it the same day and throw away what is left.",
        "Some published recipes are stronger and can burn more. If this one burns too, use a little less salt next time.",
      ],
    },
    { type: 'p', text: "A teaspoon here means a 5 ml measuring spoon. Spoons vary, so a kitchen scale is more accurate. If you are not sure, buy ready-made sachets from a pharmacy and the measuring is done for you." },
    { type: 'h2', text: "Which water?" },
    { type: 'p', text: "Never use water straight from the tap. Use distilled, sterile or boiled and cooled water. It is rare, but germs in tap water can cause a serious infection when they enter through the nose. I compare all options, including bottled water, in [which water for a nasal rinse](/blog/which-water-for-nasal-rinse)." },
    { type: 'h2', text: "Step by step" },
    {
      type: 'steps',
      items: [
        { title: "Wash your hands and prepare the bottle", text: "A rinse bottle, a neti pot or a large syringe without a needle will do." },
        { title: "Lean over the sink", text: "Turn your head slightly to one side, keep your mouth open and breathe through it." },
        { title: "Pour gently into the upper nostril", text: "The water comes out of the other nostril or the mouth. Do not squeeze hard." },
        { title: "Rinse the other side", text: "Use half of the water in the bottle for each side." },
        { title: "Blow your nose gently", text: "One side at a time, without pressure. Blowing hard can push water towards the ear." },
        { title: "Clean the bottle", text: "Rinse it with boiled or distilled water and let it air-dry." },
      ],
    },
    { type: 'h2', text: "How often?" },
    { type: 'p', text: "Once or twice a day is enough for most people while they have symptoms. If you use a medicated spray, rinse first and spray afterwards." },
    { type: 'callout', text: "A rinse should be gentle. If your ears fill up, the pressure is too high." },
    { type: 'h2', text: "When should you not rinse, or ask first?" },
    {
      type: 'ul',
      items: [
        "If your nose is completely blocked and no water passes, do not force it.",
        "Pause if you have ear pain or an ear infection.",
        "After recent nose surgery, wait until your surgeon tells you to start.",
        "For small children, ask your doctor about the amount and the method.",
      ],
    },
    { type: 'p', text: "If symptoms last more than 10 days, or you have a high fever, severe facial pain or swelling around an eye, do not lose time with rinsing; get examined." },
    { type: 'h2', text: "Sources" },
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
