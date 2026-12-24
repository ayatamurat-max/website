export type CrystalStrings = {
  dizzy: string; level: string; stage: string; gravity: string; nest: string; sensor: string; left: string; right: string;
  /** oturuyor, sırtüstü, öbür yana, doğruluyor */
  postures: [string, string, string, string];
  startTitle: string; startText: string; playSensor: string; playFinger: string; play: string; noSensor: string;
  msgLean: string; msgTurn: string; msgFast: string; msgWrong: string; msgCupula: string; msgJolt: string; msgHome: string;
  lostTitle: string; lostText: string; retry: string;
  wonTitle: string; next: string; again: string; facts: [string, string, string];
  endTitle: string; total: string; share: string; shareText: string; copied: string; restart: string;
  story: { title: string; text: string }[];
  /** Vertigo yazısına bağlantı */
  article: string;
  note: { title: string; text: string };
  urgent: { title: string; text: string };
};
