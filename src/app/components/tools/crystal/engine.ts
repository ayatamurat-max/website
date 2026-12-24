// "Kristalleri yerine oturt" oyununun kuralları. Ekrandan bağımsız; test edilebilir.
//
// Arka yarım daire kanalı, düzlemine dik bakılan bir halka olarak gösterilir. Açılar başa göredir (derece, saat yönü artı):
// 90 = dik duran başta en alt nokta, 135 = ampulla (kupula), -135 = ortak kol, yani yuvaya (utrikül) çıkış.
// Baş geriye doğru `tilt` kadar dönünce halkanın en alçak noktası 90 - tilt olur; kristaller yer çekimiyle oraya kayar.
// Bu, Epley manevrasının yaptığı işin tek düzleme indirilmiş halidir.

export const CUPULA = 121;
export const EXIT = -135;
export const TILT_MIN = -75;
export const TILT_MAX = 330;
const GAP = 8;

export type Level = { crystals: number; dir: 1 | -1; speed: number; gain: number; jolts: boolean };
/** dir: 1 yüz sola bakar, -1 aynalı (öbür kulak) */
export const LEVELS: Level[] = [
  { crystals: 3, dir: 1, speed: 62, gain: 27, jolts: false },
  { crystals: 5, dir: -1, speed: 72, gain: 37, jolts: false },
  { crystals: 8, dir: 1, speed: 80, gain: 46, jolts: true },
];

export type Crystal = { a: number; v: number; m: number; home: boolean };
export type State = {
  level: Level; tilt: number; crystals: Crystal[];
  /** Kupulanın bükülmesi, -1..1. İşareti kristallerin yönüdür */
  flow: number;
  dizzy: number; maxDizzy: number; time: number;
  jolt: { next: number; warn: boolean; left: number; sign: number };
  /** Bu adımda olanlar; ekran bunlara göre titreşim ve mesaj verir */
  events: ('home' | 'cupula' | 'jolt')[];
  status: 'play' | 'won' | 'lost';
};

const rad = Math.PI / 180;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

export function start(level: Level): State {
  const crystals = Array.from({ length: level.crystals }, (_, i) => ({
    a: 90 + (i - (level.crystals - 1) / 2) * GAP, v: 0, m: 0.84 + ((i * 7) % 5) * 0.07, home: false,
  }));
  return { level, tilt: 0, crystals, flow: 0, dizzy: 0, maxDizzy: 0, time: 0, jolt: { next: 4.5, warn: false, left: 0, sign: 1 }, events: [], status: 'play' };
}

/** turn: oyuncunun bu adımda istediği dönüş (derece, artı = geriye) */
export function step(s: State, dt: number, turn: number): void {
  s.events = [];
  if (s.status !== 'play') return;
  s.time += dt;

  // 3. bölüm: hasta başını oynatır. Bir saniye önceden haber verilir.
  if (s.level.jolts) {
    const j = s.jolt;
    j.next -= dt;
    j.warn = j.next < 1.1 && j.next > 0;
    if (j.next <= 0) { j.left = 30 * j.sign; j.sign = -j.sign; j.next = 5.5; s.events.push('jolt'); }
    if (j.left !== 0) {
      const d = clamp(j.left, -90 * dt, 90 * dt);
      j.left -= d; turn += d;
    }
  }
  s.tilt = clamp(s.tilt + turn, TILT_MIN, TILT_MAX);

  const low = 90 - s.tilt;
  const free = s.crystals.filter((c) => !c.home).sort((p, q) => p.a - q.a);
  for (const c of free) {
    const target = Math.sin((low - c.a) * rad) * s.level.speed * c.m;
    c.v += (target - c.v) * Math.min(1, dt * 7);
    c.a += c.v * dt;
    if (c.a > CUPULA) { if (c.v > 14) s.events.push('cupula'); c.a = CUPULA; c.v = Math.min(0, c.v); }
  }
  // Üst üste binmesinler
  for (let k = 0; k < 3; k++) for (let i = 1; i < free.length; i++) {
    const over = GAP - (free[i].a - free[i - 1].a);
    if (over > 0) { free[i].a = Math.min(CUPULA, free[i].a + over / 2); free[i - 1].a -= over / 2; }
  }
  for (const c of free) if (c.a <= EXIT) { c.home = true; c.v = 0; s.events.push('home'); }

  const mean = free.length ? free.reduce((t, c) => t + c.v, 0) / free.length / s.level.speed : 0;
  s.flow += (mean - s.flow) * Math.min(1, dt * 5);
  s.dizzy = clamp(s.dizzy + (Math.abs(s.flow) * s.level.gain - 8) * dt + s.events.filter((e) => e === 'cupula').length * 5, 0, 100);
  s.maxDizzy = Math.max(s.maxDizzy, s.dizzy);

  if (s.crystals.every((c) => c.home)) s.status = 'won';
  else if (s.dizzy >= 100) s.status = 'lost';
}

export function stars(s: State): 0 | 1 | 2 | 3 {
  if (s.status !== 'won') return 0;
  return s.maxDizzy < 40 ? 3 : s.maxDizzy < 70 ? 2 : 1;
}

/** Epley'deki karşılığı: 0 oturuyor, 1 sırtüstü, 2 öbür yana, 3 doğruluyor */
export function posture(tilt: number): 0 | 1 | 2 | 3 {
  return tilt < 35 ? 0 : tilt < 140 ? 1 : tilt < 235 ? 2 : 3;
}
