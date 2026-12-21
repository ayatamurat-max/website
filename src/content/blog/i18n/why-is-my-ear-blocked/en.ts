import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Why Is My Ear Blocked? Wax, Fluid or Sudden Hearing Loss",
  description: "What causes a blocked ear, what can you do at home and what should you avoid? How to tell earwax, fluid and flight pressure from sudden hearing loss, which is urgent.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Most causes of a blocked ear are simple: wax, a cold, a flight. But the same feeling can be the sign of an emergency. So first one question: did your hearing drop suddenly?" },
    { type: 'callout', text: "If hearing in one ear dropped suddenly or over a few days, do not wait. Do not assume it is wax. See an ENT doctor or go to an emergency department the same day." },
    { type: 'p', text: "Why early treatment matters is explained in [sudden hearing loss](/blog/sudden-hearing-loss)." },
    { type: 'h2', text: "Likely causes by symptom" },
    {
      type: 'ul',
      items: [
        "Fullness that built up slowly, itching, worse after a shower: possibly earwax.",
        "With or after a cold, clicking when you swallow: pressure or fluid in the middle ear.",
        "After a flight or a dive: the pressure may not have equalised.",
        "Pain, discharge, tenderness when you touch the ear: an infection of the outer or middle ear.",
        "Together with ringing and dizziness: the inner ear needs to be checked.",
        "Fullness that changes when you move your jaw: it may come from the jaw joint.",
      ],
    },
    { type: 'h2', text: "If it is earwax" },
    { type: 'p', text: "Wax normally leaves the ear by itself. Cotton swabs push it in and pack it down. Softening drops help most people. There is no evidence that ear candles or ear vacuums work. If you have a hole in the eardrum, a ventilation tube, pain or discharge, ask before using drops. More in [earwax and cotton swabs](/blog/earwax-cotton-swabs)." },
    { type: 'h2', text: "If it is fluid or pressure" },
    { type: 'p', text: "Fullness after a cold usually passes within weeks. Swallowing, chewing gum and yawning help. You can close your nose and blow very gently, but never with force." },
    { type: 'p', text: "In an adult, fluid on one side that lasts for weeks must be examined. Very rarely the cause is a growth behind the nose, and that area can only be seen with an endoscope." },
    { type: 'h2', text: "In children" },
    { type: 'p', text: "A child may not say “my ear is blocked”. They turn up the television, do not respond when called or seem absent in class. Fluid in the middle ear usually clears within 3 months; if it lasts longer, a hearing test and follow-up are needed." },
    { type: 'h2', text: "When to see a doctor?" },
    {
      type: 'steps',
      items: [
        { title: "Today", text: "Sudden hearing loss, severe dizziness, a drooping face, swelling behind the ear with fever." },
        { title: "Within days", text: "Pain, discharge, hearing that keeps getting worse." },
        { title: "This month", text: "Fullness for more than three weeks, wax that keeps returning, new ringing." },
      ],
    },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "NHS. Earwax build-up. https://www.nhs.uk/conditions/earwax/",
        "NHS. Glue ear. https://www.nhs.uk/conditions/glue-ear/",
        "RNID. Sudden hearing loss. https://rnid.org.uk/information-and-support/hearing-loss/types-and-causes/sudden-hearing-loss/",
      ],
    },
  ],
};

export default t;
