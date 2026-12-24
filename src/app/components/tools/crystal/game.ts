// Oyunun ekranı: SVG çizim, sensör, parmak, düğme ve klavye. React'tan bağımsızdır; Crystal.tsx yalnızca bağlar.
import { LEVELS, EXIT, posture, stars, start, step, type State } from './engine';
import type { CrystalStrings } from '@/content/tools/crystal/types';

type Css = Record<string, string>;
const R = 64;
const rad = Math.PI / 180;
const BEST = 'kristal-yildiz';
const BUTTON_SPEED = 42;
const TILT_DEAD = 4;
const TILT_FULL = 32;
const TILT_SPEED = 75;

const HEAD = `
<path d="M-34 172V122C-60 128-100 124-112 104C-118 92-112 84-118 76C-124 70-134 66-130 56C-128 50-138 46-136 38C-134 30-162 26-160 8C-158-8-134-24-132-48C-130-110-76-152 2-152C84-152 136-96 136-20C136 50 96 84 74 112V172Z" fill="#F4CDAA"/>
<path d="M-34 122C-10 118 40 116 74 112V136C40 144-4 140-34 134Z" fill="#DDA982"/>
<path d="M-130-58C-142-128-72-170 8-168C102-166 154-100 152-18C152 46 112 86 82 110C92 72 90 44 98 20L40-92C0-104-70-104-130-58Z" fill="#24385A"/>
<path d="M-126-72C-150-84-152-112-136-128C-132-108-116-100-98-104Z" fill="#24385A"/>
<rect x="-48" y="152" width="136" height="36" rx="15" fill="#00B4D8"/><path d="M-40 170H80" stroke="#0A192F" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="-112" cy="26" rx="11" ry="8" fill="#F0A58E" data-p="cheek"/>
<ellipse cx="-112" cy="-30" rx="13" ry="16" fill="#fff"/><g data-p="pupil"><circle cx="-116" cy="-29" r="7.5" fill="#0A192F"/><circle cx="-118.500" cy="-32" r="2.300" fill="#fff"/></g>
<path data-p="lid" d="M-126-34A13 16 0 0 1-98-34Z" fill="#E6B790" opacity="0"/>
<path data-p="brow" d="M-128-56Q-114-64-100-56" fill="none" stroke="#24385A" stroke-width="6" stroke-linecap="round"/>
<path data-p="mouth" d="M-126 58Q-114 64-102 58" fill="none" stroke="#8C3F3A" stroke-width="5" stroke-linecap="round"/>`;

const arc = (from: number, to: number, r: number) => {
  const p = (a: number) => `${(r * Math.cos(a * rad)).toFixed(1)} ${(r * Math.sin(a * rad)).toFixed(1)}`;
  return `M${p(from)}A${r} ${r} 0 ${Math.abs(from - to) > 180 ? 1 : 0} ${from > to ? 0 : 1} ${p(to)}`;
};
const TUBE = arc(135, EXIT, R);
const AMP = [R * Math.cos(133 * rad), R * Math.sin(133 * rad)];
const EAR = `
<circle r="95" fill="#0B1F38"/><circle r="95" fill="none" stroke="#E5A93C" stroke-width="5"/>
<g fill="none" stroke="#8FDDF3" stroke-linecap="round"><path d="${TUBE}" stroke-width="32"/></g>
<g fill="#8FDDF3"><ellipse cx="-56" cy="0" rx="25" ry="54"/><circle cx="${AMP[0]}" cy="${AMP[1]}" r="20"/></g>
<path d="${TUBE}" fill="none" stroke="#134463" stroke-width="26" stroke-linecap="round"/>
<g fill="#134463"><ellipse cx="-56" cy="0" rx="22" ry="51"/><circle cx="${AMP[0]}" cy="${AMP[1]}" r="17"/></g>
<ellipse data-p="nest" cx="-59" cy="0" rx="17" ry="42" fill="#E5A93C" opacity=".4"/>
<path d="M-75-30Q-81 0-75 30" fill="none" stroke="#F6D58F" stroke-width="5" stroke-linecap="round"/>
<g data-p="cupula"><path d="M0 0Q-9-12-4-25Q6-27 9-22Q5-10 7 0Z" fill="#F59BB5"/></g>`;

const gem = `<path d="M0-7.500 6.500-3.700V3.700L0 7.500-6.500 3.700V-3.700Z" fill="#E5A93C" stroke="#7A5312" stroke-width="1"/><path d="M0-7.500 6.500-3.700 0 0-6.500-3.700Z" fill="#FFE9B0"/><path d="M0 0 6.500-3.700V3.700L0 7.500Z" fill="#C98A1E"/>`;
const star = (on: boolean, css: Css) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${css.star}${on ? ` ${css.starOn}` : ''}"><path d="M12 2l3 6.600 7.200.8-5.400 4.800 1.600 7L12 17.600 5.600 21.200l1.600-7L1.800 9.400 9 8.600z"/></svg>`;

/** Ekranın sağ kenarının ne kadar aşağıda olduğu (derece). Telefon dik de tutulsa yatay da tutulsa çalışır. */
export function lean(beta: number, gamma: number, screenAngle: number): number {
  const b = beta * rad, g = gamma * rad;
  const x = Math.cos(b) * Math.sin(g); // aşağı yönün cihazın sağına düşen payı
  const y = -Math.sin(b); // ve üst kenarına düşen payı
  const v = screenAngle === 90 ? -y : screenAngle === 270 || screenAngle === -90 ? y : Math.abs(screenAngle) === 180 ? -x : x;
  return Math.asin(Math.max(-1, Math.min(1, v))) / rad;
}
export function leanSpeed(deg: number): number {
  const m = Math.abs(deg) - TILT_DEAD;
  if (m <= 0) return 0;
  const k = Math.min(1, m / (TILT_FULL - TILT_DEAD));
  return Math.sign(deg) * TILT_SPEED * (0.35 * k + 0.65 * k * k);
}

export function mountGame(root: HTMLElement, t: CrystalStrings, css: Css): () => void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(pointer: coarse)').matches && 'DeviceOrientationEvent' in window;
  root.innerHTML = `
<div class="${css.game}">
  <div class="${css.hud}"><span data-e="level"></span><div class="${css.meter}"><span id="k-dizzy">${t.dizzy}</span><div class="${css.bar}" role="meter" aria-labelledby="k-dizzy" aria-valuemin="0" aria-valuemax="100" data-e="meter"><i data-e="fill"></i></div></div></div>
  <p class="${css.legend}"><span><i class="${css.nest}"></i>${t.nest}</span><span><i class="${css.sensor}"></i>${t.sensor}</span></p>
  <div class="${css.stage}" data-e="stage" tabindex="0" role="application" aria-label="${t.stage}">
    <svg viewBox="-215 -215 430 430" aria-hidden="true">
      <circle r="208" class="${css.dial}"/>
      <g data-p="hint" class="${css.hint}"><path d="${arc(200, 292, 203)}"/><path d="M0-14 16 0 0 14" transform="translate(${203 * Math.cos(292 * rad)} ${203 * Math.sin(292 * rad)}) rotate(22)"/></g>
      <g data-p="mirror"><g data-p="head">${HEAD}${EAR}<g data-p="gems"></g></g></g>
    </svg>
    <span class="${css.home}"><svg viewBox="-9 -9 18 18" aria-hidden="true">${gem}</svg><b data-e="count"></b></span>
    <span class="${css.posture}" data-e="posture"></span>
    <span class="${css.gravity}"><svg viewBox="0 0 12 24" aria-hidden="true"><path d="M6 1v20M1 16l5 6 5-6"/></svg>${t.gravity}</span>
    <div class="${css.card}" data-e="card"></div>
  </div>
  <p class="${css.msg}" data-e="msg" aria-live="polite"></p>
  <div class="${css.lean}" data-e="lean" hidden><i data-e="dot"></i></div>
  <div class="${css.buttons}" data-e="buttons">
    <button type="button" data-e="left" aria-label="${t.left}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.300 6.600M4 4v7h7"/></svg></button>
    <button type="button" data-e="right" aria-label="${t.right}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.300 6.600M20 4v7h-7"/></svg></button>
  </div>
</div>`;
  const e = (k: string) => root.querySelector<HTMLElement>(`[data-e="${k}"]`)!;
  const p = (k: string) => root.querySelector<SVGElement>(`[data-p="${k}"]`)!;
  const stage = e('stage'), card = e('card'), msg = e('msg');

  let level = 0;
  let s: State = start(LEVELS[0]);
  let running = false;
  let raf = 0, last = 0, finish = 0;
  let drag = 0; // parmakla biriken dönüş (ekranda saat yönü artı)
  let held = 0; // düğme ya da ok tuşu: -1, 0, 1
  let sensor = false, leaning = 0, sensorSeen = false;
  let said = '', sayUntil = 0;
  let gems: { el: SVGGElement; x: number; y: number }[] = [];
  let best: number[] = [0, 0, 0];
  try { const b = JSON.parse(localStorage.getItem(BEST) ?? '[]'); if (Array.isArray(b)) best = best.map((_, i) => Math.min(3, Math.max(0, Number(b[i]) || 0))); } catch { /* gizli pencere */ }

  const say = (text: string, hold = 1.8) => {
    if (text !== said) { msg.textContent = text; said = text; }
    sayUntil = s.time + hold;
  };

  const load = (i: number) => {
    level = i;
    s = start(LEVELS[i]);
    finish = 0; drag = 0; held = 0;
    p('mirror').setAttribute('transform', `scale(${s.level.dir} 1)`);
    p('hint').setAttribute('transform', `scale(${s.level.dir} 1)`);
    p('hint').style.opacity = '1';
    p('gems').innerHTML = s.crystals.map(() => `<g>${gem}</g>`).join('');
    gems = Array.from(p('gems').children, (el) => ({ el: el as SVGGElement, x: 0, y: 0 }));
    s.crystals.forEach((c, k) => { gems[k].x = lane(k) * Math.cos(c.a * rad); gems[k].y = lane(k) * Math.sin(c.a * rad); });
    e('level').textContent = `${t.level} ${i + 1}/3`;
    draw(0);
  };
  const lane = (k: number) => R + (k % 2 ? 4.5 : -4.5);

  const draw = (dt: number) => {
    const tilt = s.tilt + finish;
    p('head').setAttribute('transform', `rotate(${tilt.toFixed(2)})`);
    let n = 0;
    s.crystals.forEach((c, k) => {
      const g = gems[k];
      let x = lane(k) * Math.cos(c.a * rad), y = lane(k) * Math.sin(c.a * rad);
      if (c.home) {
        x = -66 + (n % 2) * 14; y = -27 + Math.floor(n / 2) * 18; n++;
        const f = dt ? Math.min(1, dt * 7) : 1;
        g.x += (x - g.x) * f; g.y += (y - g.y) * f;
      } else { g.x = x; g.y = y; }
      g.el.setAttribute('transform', `translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${(c.a * 2).toFixed(0)})`);
    });
    // Kupula: kristaller akarken bükülür, göz de bu yüzden titrer (nistagmus: yavaş kayma, hızlı geri sıçrama)
    p('cupula').setAttribute('transform', `translate(${(R + 14) * Math.cos(127 * rad)} ${(R + 14) * Math.sin(127 * rad)}) rotate(${37 + s.flow * 42})`);
    const amp = s.status === 'play' && !reduce ? Math.min(1, Math.abs(s.flow) * 1.5 + s.dizzy / 260) : 0;
    const saw = ((s.time * 2.6) % 1) - 0.5;
    p('pupil').setAttribute('transform', `translate(${(saw * 9 * amp).toFixed(1)} ${(saw * -4 * amp).toFixed(1)})`);
    const bad = s.dizzy > 62, meh = s.dizzy > 30, won = s.status === 'won';
    p('mouth').setAttribute('d', won ? 'M-128 54Q-114 74-100 56' : bad ? 'M-127 62Q-121 54-115 61T-102 60' : meh ? 'M-126 61H-103' : 'M-126 58Q-114 64-102 58');
    p('brow').setAttribute('d', bad ? 'M-128-60Q-114-58-100-52' : 'M-128-56Q-114-64-100-56');
    p('cheek').setAttribute('fill', bad ? '#A9C98B' : '#F0A58E');
    p('lid').setAttribute('opacity', bad && !won ? '1' : '0');
    p('nest').setAttribute('opacity', String(0.4 + 0.35 * (n / s.crystals.length)));
    e('fill').style.width = `${s.dizzy}%`;
    e('fill').className = bad ? css.hot : meh ? css.warm : '';
    e('meter').setAttribute('aria-valuenow', String(Math.round(s.dizzy)));
    e('count').textContent = `${n}/${s.crystals.length}`;
    e('posture').textContent = won ? t.postures[0] : t.postures[posture(s.tilt)];
    if (s.tilt > 55) p('hint').style.opacity = '0';
    if (sensor) e('dot').style.left = `${50 + Math.max(-1, Math.min(1, leaning / TILT_FULL)) * 46}%`;
  };

  const loop = (now: number) => {
    if (!running) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (s.status === 'play') {
      const free = Math.max(-150 * dt, Math.min(150 * dt, drag));
      drag -= free;
      const turn = (free + held * BUTTON_SPEED * dt + (sensor ? leanSpeed(leaning) * dt : 0)) * s.level.dir;
      step(s, dt, turn);
      if (s.events.includes('home')) { try { navigator.vibrate?.(18); } catch { /* yok */ } say(t.msgHome); }
      if (s.events.includes('cupula')) say(t.msgCupula, 2.4);
      else if (s.jolt.warn) say(t.msgJolt, 1);
      else if (s.time > sayUntil) {
        if (Math.abs(s.flow) > 0.62) say(t.msgFast, 1.4);
        else if (s.tilt < -14) say(t.msgWrong, 1.4);
        else say(sensor ? t.msgLean : t.msgTurn, 0.5);
      }
      draw(dt);
      if (sensor && !sensorSeen && s.time > 1.5) { sensor = false; e('lean').hidden = true; e('buttons').hidden = false; say(t.noSensor, 4); }
      const after = s.status as State['status'];
      if (after !== 'play') held = 0;
      if (after === 'lost') { running = false; showLost(); return; }
    } else {
      // Kazandı: baş doğrulur, sonra kart açılır
      const left = 360 - s.tilt - finish;
      finish += Math.min(left, Math.max(40, left * 2.6) * dt);
      s.dizzy = Math.max(0, s.dizzy - 60 * dt);
      draw(dt);
      if (left < 0.5) { running = false; showWon(); return; }
    }
    raf = requestAnimationFrame(loop);
  };

  const onLean = (ev: DeviceOrientationEvent) => {
    if (ev.beta === null || ev.gamma === null) return;
    sensorSeen = true;
    const v = lean(ev.beta, ev.gamma, screen.orientation?.angle ?? Number((window as { orientation?: number }).orientation ?? 0));
    leaning += (v - leaning) * 0.35;
  };
  const useSensor = async (): Promise<boolean> => {
    const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    try { if (D.requestPermission && (await D.requestPermission()) !== 'granted') return false; } catch { return false; }
    addEventListener('deviceorientation', onLean);
    return true;
  };

  const play = (i: number) => {
    load(i);
    card.hidden = true;
    e('lean').hidden = !sensor;
    e('buttons').hidden = sensor;
    said = ''; sayUntil = 0;
    running = true; last = 0;
    if (!touch) stage.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  };

  /** Kart: başlık, metin, düğmeler. Metinler dil dosyasından gelir, kullanıcı girdisi yoktur. */
  const show = (html: string, buttons: [string, () => void][]) => {
    card.innerHTML = `<div>${html}<div class="${css.cardButtons}"></div></div>`;
    const box = card.querySelector(`.${css.cardButtons}`)!;
    buttons.forEach(([label, fn], k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.className = k === 0 ? css.primary : css.secondary; b.onclick = fn;
      box.append(b);
    });
    card.hidden = false;
    if (!touch) card.querySelector('button')?.focus({ preventScroll: true });
  };
  const showStart = () => {
    msg.textContent = '';
    const finger: [string, () => void] = [touch ? t.playFinger : t.play, () => { sensor = false; removeEventListener('deviceorientation', onLean); play(0); }];
    const withSensor: [string, () => void] = [t.playSensor, async () => {
      sensorSeen = false; leaning = 0;
      sensor = await useSensor();
      play(0);
      if (!sensor) say(t.noSensor, 4);
    }];
    show(`<h2>${t.startTitle}</h2><p>${t.startText}</p>`, touch ? [withSensor, finger] : [finger]);
  };
  const showLost = () => { msg.textContent = ''; show(`<h2>${t.lostTitle}</h2><p>${t.lostText}</p>`, [[t.retry, () => play(level)]]); };
  const showWon = () => {
    const n = stars(s);
    best[level] = Math.max(best[level], n);
    try { localStorage.setItem(BEST, JSON.stringify(best)); } catch { /* gizli pencere */ }
    msg.textContent = '';
    const row = `<p class="${css.stars}" role="img" aria-label="${n}/3">${[1, 2, 3].map((k) => star(k <= n, css)).join('')}</p>`;
    const again: [string, () => void] = [t.again, () => play(level)];
    if (level < 2) show(`${row}<h2>${t.wonTitle}</h2><p>${t.facts[level]}</p>`, [[t.next, () => play(level + 1)], again]);
    else {
      const total = best.reduce((a, b) => a + b, 0);
      show(`${row}<h2>${t.endTitle}</h2><p>${t.facts[2]}</p><p><strong>${t.total}: ${total}/9</strong></p>`, [[t.share, () => void shareIt(total)], [t.restart, () => play(0)]]);
    }
  };
  const shareIt = async (total: number) => {
    const text = `${t.shareText} ${total}/9`;
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) await navigator.share({ text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); msg.textContent = t.copied; }
    } catch { /* vazgeçti */ }
  };

  // Parmakla ya da fareyle çevirme
  let prev: number | null = null;
  const angle = (ev: PointerEvent) => { const b = stage.getBoundingClientRect(); return Math.atan2(ev.clientY - b.top - b.height / 2, ev.clientX - b.left - b.width / 2) / rad; };
  stage.addEventListener('pointerdown', (ev) => { if (!running || (ev.target as Element).closest('button')) return; prev = angle(ev); stage.setPointerCapture(ev.pointerId); });
  stage.addEventListener('pointermove', (ev) => {
    if (prev === null) return;
    const a = angle(ev);
    drag = Math.max(-60, Math.min(60, drag + ((a - prev + 540) % 360) - 180));
    prev = a;
  });
  const drop = () => { prev = null; };
  stage.addEventListener('pointerup', drop);
  stage.addEventListener('pointercancel', drop);
  for (const [k, d] of [['left', -1], ['right', 1]] as const) {
    const b = e(k);
    b.addEventListener('pointerdown', (ev) => { held = d; b.setPointerCapture(ev.pointerId); });
    for (const up of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(up, () => { held = 0; });
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
    // Klavye ya da ekran okuyucu: her basış kısa bir dönüş
    b.addEventListener('click', (ev) => { if (ev.detail === 0) drag += d * 12; });
  }
  stage.addEventListener('keydown', (ev) => {
    if (!running || (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight')) return;
    ev.preventDefault(); held = ev.key === 'ArrowLeft' ? -1 : 1;
  });
  const keyUp = () => { held = 0; };
  stage.addEventListener('keyup', keyUp);
  stage.addEventListener('blur', keyUp);
  const onHide = () => { last = 0; held = 0; };
  document.addEventListener('visibilitychange', onHide);

  load(0);
  showStart();
  return () => {
    running = false;
    cancelAnimationFrame(raf);
    removeEventListener('deviceorientation', onLean);
    document.removeEventListener('visibilitychange', onHide);
    root.innerHTML = '';
  };
}
