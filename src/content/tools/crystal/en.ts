import type { CrystalStrings } from './types';

const t: CrystalStrings = {
  dizzy: 'Dizziness', level: 'Level', stage: 'Game area. Use the left and right arrow keys to turn the head.', gravity: 'Gravity', nest: 'Home', sensor: 'Sensor', left: 'Turn left', right: 'Turn right',
  postures: ['Sitting', 'Lying back', 'Turning to the other side', 'Sitting up'],
  startTitle: 'The crystals have slipped out of place', startText: 'Turn the head backwards, in the direction of the arrow, so that the crystals slide through the canal and back home. Rush it and the dizziness grows.',
  playSensor: 'Play by tilting the phone', playFinger: 'Play with your finger', play: 'Start', noSensor: 'The motion sensor is not available. Turn with your finger or the buttons.',
  msgLean: 'Tilt the phone gently to one side. The more you tilt, the faster it turns.', msgTurn: 'Turn the head with your finger or the buttons.',
  msgFast: 'The crystals are moving fast. Stop and let them settle.', msgWrong: 'Wrong way. The crystals are sliding towards the sensor.', msgCupula: 'The crystals hit the sensor!', msgJolt: 'Careful, the patient is about to move!', msgHome: 'One crystal is home.',
  lostTitle: 'Too dizzy', lostText: 'Turn a little, wait until the crystals stop, then go on.', retry: 'Try again',
  wonTitle: 'The crystals are home!', next: 'Next level', again: 'Repeat this level',
  facts: ['These crystals are real: tiny grains of calcium carbonate in your inner ear that help you keep your balance.', 'When the crystals stop, the spinning stops. That is why an attack usually lasts less than a minute.', 'In the clinic, the doctor turns your head and body step by step and waits at each step. It is called the Epley manoeuvre.'],
  endTitle: 'All three levels done!', total: 'Total stars', share: 'Share your result', shareText: 'I put the ear crystals back in place. My stars:', copied: 'Copied.', restart: 'Play again from the start',
  story: [
    { title: 'What really happens?', text: 'Your inner ear has tiny crystals that sense gravity. If some come loose and slip into one of the semicircular canals, they drag the fluid in the canal whenever you move your head. The brain reads this as “I am spinning”, and the eyes flicker. This short dizziness, which comes when you turn over in bed or look up, is called benign paroxysmal positional vertigo (BPPV).' },
    { title: 'How close is the game to reality?', text: 'It is true that the crystals slide with gravity, that fast movement makes the spinning worse and that waiting helps. A doctor does not turn your head like a wheel, though; the same path is followed in a few steps, by turning your head and body to the side. Most patients feel better after one or a few treatments.' },
  ],
  article: 'Read the article on vertigo →',
  note: { title: 'This game is not a treatment', text: 'Which ear and which canal is affected can only be found by an examination. A manoeuvre for the wrong ear or the wrong canal does not work and can make things worse. Do not try on yourself what you did in the game.' },
  urgent: { title: 'Go to an emergency department or call 112 (or your local number) if you have', text: 'Dizziness together with double vision or loss of vision, hearing loss, trouble speaking, weakness or numbness in an arm or leg, or a headache more severe than you have ever had.' },
};

export default t;
