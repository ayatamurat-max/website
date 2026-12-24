import type { CrystalStrings } from './types';

const t: CrystalStrings = {
  dizzy: 'Schwindel', level: 'Runde', stage: 'Spielfeld. Drehen Sie den Kopf mit den Pfeiltasten links und rechts.', gravity: 'Schwerkraft', nest: 'Zuhause', sensor: 'Sensor', left: 'Nach links drehen', right: 'Nach rechts drehen',
  postures: ['Sitzt', 'Liegt auf dem Rücken', 'Dreht sich zur anderen Seite', 'Richtet sich auf'],
  startTitle: 'Die Kristalle sind verrutscht', startText: 'Drehen Sie den Kopf in Pfeilrichtung nach hinten, damit die Kristalle durch den Kanal nach Hause gleiten. Wer hetzt, dem wird schwindelig.',
  playSensor: 'Durch Neigen des Handys spielen', playFinger: 'Mit dem Finger spielen', play: 'Start', noSensor: 'Der Bewegungssensor ist nicht verfügbar. Drehen Sie mit dem Finger oder den Tasten.',
  msgLean: 'Neigen Sie das Handy leicht zur Seite. Je stärker, desto schneller.', msgTurn: 'Drehen Sie den Kopf mit dem Finger oder den Tasten.',
  msgFast: 'Die Kristalle sind zu schnell. Anhalten, bis sie ruhen.', msgWrong: 'Falsche Richtung. Die Kristalle rutschen zum Sensor.', msgCupula: 'Die Kristalle sind an den Sensor gestoßen!', msgJolt: 'Achtung, der Patient bewegt gleich den Kopf!', msgHome: 'Ein Kristall ist zu Hause.',
  lostTitle: 'Zu viel Schwindel', lostText: 'Ein Stück drehen, warten, bis die Kristalle ruhen, dann weiter.', retry: 'Noch einmal',
  wonTitle: 'Die Kristalle sind zu Hause!', next: 'Nächste Runde', again: 'Runde wiederholen',
  facts: ['Diese Kristalle gibt es wirklich: winzige Körnchen aus Kalziumkarbonat im Innenohr, die beim Gleichgewicht helfen.', 'Ruhen die Kristalle, hört auch das Drehen auf. Deshalb dauert ein Anfall meist weniger als eine Minute.', 'In der Praxis dreht der Arzt Kopf und Körper Schritt für Schritt und wartet jedes Mal ab. Das heißt Epley-Manöver.'],
  endTitle: 'Alle drei Runden geschafft!', total: 'Sterne insgesamt', share: 'Ergebnis teilen', shareText: 'Ich habe die Ohrkristalle zurückgebracht. Meine Sterne:', copied: 'Kopiert.', restart: 'Von vorn spielen',
  story: [
    { title: 'Was passiert wirklich?', text: 'Im Innenohr gibt es winzige Kristalle, die die Schwerkraft wahrnehmen. Lösen sich einige und geraten in einen der Bogengänge, ziehen sie bei jeder Kopfbewegung die Flüssigkeit im Gang mit. Das Gehirn versteht das als „ich drehe mich“, und die Augen zucken. Dieser kurze Schwindel beim Umdrehen im Bett oder beim Blick nach oben heißt gutartiger Lagerungsschwindel (BPLS).' },
    { title: 'Wie nah ist das Spiel an der Wirklichkeit?', text: 'Es stimmt, dass die Kristalle mit der Schwerkraft gleiten, dass schnelle Bewegung den Schwindel verstärkt und dass Abwarten hilft. Der Arzt dreht Ihren Kopf aber nicht wie ein Rad; er folgt demselben Weg in wenigen Schritten, indem er Kopf und Körper zur Seite dreht. Den meisten Patienten geht es nach einer oder wenigen Behandlungen besser.' },
  ],
  article: 'Artikel über Schwindel lesen →',
  note: { title: 'Dieses Spiel ist keine Behandlung', text: 'Welches Ohr und welcher Bogengang betroffen ist, zeigt nur die Untersuchung. Ein Manöver für das falsche Ohr oder den falschen Gang hilft nicht und kann die Beschwerden verstärken. Probieren Sie das Gespielte nicht an sich selbst aus.' },
  urgent: { title: 'Sofort in die Notaufnahme oder 112 (oder die örtliche Notrufnummer) bei', text: 'Schwindel zusammen mit Doppeltsehen oder Sehverlust, Hörverlust, Sprachstörung, Schwäche oder Taubheit in Arm oder Bein oder Kopfschmerzen, wie Sie sie noch nie so stark hatten.' },
};

export default t;
