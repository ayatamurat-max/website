import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "What Is Vertigo? Dizziness, Ear Crystals and the Epley Manoeuvre",
  description: "Does the room spin when you turn over in bed? Causes of vertigo, loose ear crystals (BPPV), how well the Epley manoeuvre works and the signs that need emergency care.",
  readMinutes: 5,
  body: [
    { type: 'p', text: "You turn over in bed and suddenly the room starts to spin. A few seconds later everything stops. The most common cause is tiny crystals that have moved out of place in the inner ear, and this can often be put right in the examination room." },
    { type: 'callout', text: "If dizziness comes with double vision or loss of vision, hearing loss, trouble speaking, weakness or numbness in an arm or leg, or a headache more severe than you have ever had, go to an emergency department or call 112 (or your local number) now. Do not drive yourself." },
    { type: 'h2', text: "Vertigo is a symptom, not a disease" },
    { type: 'p', text: "I always explain it to my patients like this: three messengers keep you balanced. Your eyes see where you are, the balance organ in the inner ear measures how your head moves, and your muscles and joints report the position of your body. When all three say the same thing, you do not even notice your balance. When one of them disagrees, the brain gets confused and you feel “I am spinning”. That feeling is called vertigo, and it can have different causes." },
    { type: 'h2', text: "How long it lasts tells us a lot" },
    {
      type: 'ul',
      items: [
        "Seconds, a minute at most, when you move your head: loose ear crystals (BPPV) come to mind.",
        "Minutes to hours, with ringing, fullness and reduced hearing in one ear: it may be Ménière’s disease.",
        "Minutes to days, with a history of migraine and sensitivity to light and sound: it may be vestibular migraine.",
        "Days without a break: it may be inflammation of the balance nerve, but a stroke can also start this way. You need to be examined the same day.",
      ],
    },
    { type: 'p', text: "This list is a guide, not a diagnosis. The symptoms can overlap." },
    { type: 'h2', text: "How do ear crystals come loose?" },
    { type: 'p', text: "The inner ear contains tiny calcium carbonate crystals that sense gravity. Some can break off and fall into one of the semicircular canals. When you move your head they drag the fluid in the canal, and the brain receives a false message: “we are turning”. When the crystals stop, the spinning stops, which is why an attack is short. It can follow a blow to the head or an inner ear infection, but in most people no clear cause is found." },
    { type: 'p', text: "The easiest way to see it is to try it: in the game [Bring the ear crystals home](/araclar/kristal-oyunu) you turn the head, and the crystals slide with gravity just as they do in real life." },
    { type: 'h2', text: "What do I do in the examination?" },
    {
      type: 'steps',
      items: [
        { title: "I listen", text: "When, how long, with which movement? Much of the diagnosis lies in these three questions." },
        { title: "Dix-Hallpike test", text: "I turn your head to one side and lay you back quickly. A typical flicker of the eyes shows which ear and which canal are affected." },
        { title: "Epley manoeuvre", text: "If the posterior canal is affected, I turn your head and body in a few steps and wait at each one. The crystals leave the canal and return to their place. It takes a few minutes." },
      ],
    },
    { type: 'p', text: "With typical findings, most patients do not need an X-ray or MRI. If the findings do not fit, or something points to the nervous system, I ask for further tests." },
    { type: 'h2', text: "How well does the Epley manoeuvre work?" },
    { type: 'p', text: "In a Cochrane review of eleven trials, vertigo went away completely in 21 percent of the comparison groups and in 56 percent of those who had the Epley manoeuvre. Most of the trials were small and follow-up was short. If the first attempt does not work, it can be repeated. According to the same review, the crystals move again later in about one third of patients; the manoeuvre is then done again." },
    { type: 'p', text: "Medicines for dizziness can ease nausea, but they do not put the crystals back. Taking them for a long time can delay the recovery of your balance." },
    { type: 'h2', text: "At home until you are examined" },
    {
      type: 'ul',
      items: [
        "Get out of bed slowly and sit on the edge first.",
        "Sit down as soon as the spinning starts. Leave a light on at night; a fall can be more dangerous than the vertigo itself.",
        "Squat instead of bending down, and do not reach up to high shelves.",
        "Do not drive or climb ladders while you are dizzy.",
        "Do not copy a manoeuvre from the internet before you have a diagnosis. For the wrong ear or the wrong canal it does not work. If you have a neck, spine or eye problem, always ask first.",
      ],
    },
    { type: 'p', text: "I tell the story of vertigo, from Hitchcock’s film to the Dix-Hallpike test, in a documentary on my YouTube channel (in Turkish): https://www.youtube.com/@Op.Dr.MuratAyata" },
    { type: 'h2', text: "Sources" },
    {
      type: 'ul',
      items: [
        "Hilton MP, Pinder DK. The Epley (canalith repositioning) manoeuvre for BPPV. Cochrane, 2014. https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD003162.pub3",
        "AAO-HNS. Clinical Practice Guideline: BPPV (Update), 2017. https://pubmed.ncbi.nlm.nih.gov/28248609/",
        "Dizziness and vertigo: differential diagnosis (review). https://pmc.ncbi.nlm.nih.gov/articles/PMC7297064",
        "NHS. Vertigo. https://www.nhs.uk/conditions/vertigo/",
      ],
    },
  ],
};

export default t;
