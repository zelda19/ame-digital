'use client';

import { useEffect, useRef } from 'react';

const W = 1920;
const H = 1080;
const CX = W / 2;
const CY = H / 2;
const DIAG_R = Math.hypot(W, H) * 0.56;

const DURATION = 15.0;
const BPM = 120;
const BEAT = 60 / BPM;

const COLOR = {
  paper: '#F3EDE2',
  paperMuted: '#DDD5C5',
  paperRule: '#CBC2B1',
  ink: '#111114',
  inkSoft: '#4A4945',
  black: '#0E0E10',
  accent: '#4B7BF5', // Cornflower blue (tuned to storefront --ls-corn)
  white: '#F3EDE2',
  whiteSoft: '#9D9991',
} as const;

const FONT_FAMILY = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const OPEN_FONT = `700 84px ${FONT_FAMILY}`;
const HERO_FONT = `800 184px ${FONT_FAMILY}`;

const TOGGLE = {
  w: 152,
  h: 82,
  pad: 9,
  knobR: 32,
  gap: 44,
};

const GRAPH_T0 = 2.5;
const GRAPH_T1 = 4.15;
const GRAPH_K = 140;
const GRAPH_C = 9.2;

const GRAPH = {
  left: 340,
  right: 1580,
  baseY: 720,
  targetY: 420,
};

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const invLerp = (a: number, b: number, v: number) => clamp((v - a) / (b - a), 0, 1);

function easeOutCubic(t: number) {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

function easeInCubic(t: number) {
  const u = clamp(t, 0, 1);
  return u * u * u;
}

function easeInOutCubic(t: number) {
  const u = clamp(t, 0, 1);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

function spring(t: number, stiffness = 260, damping = 18) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(stiffness);
  const zeta = damping / (2 * w0);
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const env = Math.exp(-zeta * w0 * t);
    return 1 - env * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
  }
  const env = Math.exp(-w0 * t);
  return 1 - env * (1 + w0 * t);
}

function graphSpringValue(u: number) {
  return spring(u * (GRAPH_T1 - GRAPH_T0), GRAPH_K, GRAPH_C);
}

function graphPoint(u: number) {
  const x = lerp(GRAPH.left, GRAPH.right, clamp(u, 0, 1));
  const val = graphSpringValue(u);
  const y = lerp(GRAPH.baseY, GRAPH.targetY, val);
  return { x, y, val };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

function drawMorphShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  radius: number,
  angle: number,
  fillStyle: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  roundRectPath(ctx, -w / 2, -h / 2, w, h, radius);
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.restore();
}

function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string = COLOR.accent,
) {
  if (r <= 0.1) return;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawCursor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  alpha = 1,
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 44);
  ctx.lineTo(11, 34);
  ctx.lineTo(19, 50);
  ctx.lineTo(26, 47);
  ctx.lineTo(18, 31);
  ctx.lineTo(32, 31);
  ctx.closePath();

  ctx.fillStyle = COLOR.ink;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = COLOR.paper;
  ctx.stroke();

  ctx.restore();
}

type MeasuredLetter = { ch: string; x: number; w: number; cx: number };
type MeasuredText = { total: number; letters: MeasuredLetter[] };
type OpenMetrics = {
  openM: MeasuredText;
  heroM: MeasuredText;
  textStartX: number;
  toggleX: number;
  toggleY: number;
  knobOffX: number;
  knobOnX: number;
  knobY: number;
  heroStartX: number;
  heroBaselineY: number;
  heroDotX: number;
  heroDotY: number;
};

function measureLetters(ctx: CanvasRenderingContext2D, text: string, font: string): MeasuredText {
  ctx.save();
  ctx.font = font;
  const total = ctx.measureText(text).width;
  const letters: MeasuredLetter[] = [];
  for (let i = 0; i < text.length; i++) {
    const prefix = text.slice(0, i);
    const ch = text[i];
    const x = ctx.measureText(prefix).width;
    const w = ctx.measureText(ch).width;
    letters.push({ ch, x, w, cx: x + w / 2 });
  }
  ctx.restore();
  return { total, letters };
}

function getOpenMetrics(ctx: CanvasRenderingContext2D): OpenMetrics {
  const fullStr = 'Go Onl\u0131ne';
  const heroStr = 'Onl\u0131ne';
  const openM = measureLetters(ctx, fullStr, OPEN_FONT);
  const heroM = measureLetters(ctx, heroStr, HERO_FONT);

  const groupW = openM.total + TOGGLE.gap + TOGGLE.w;
  const textStartX = CX - groupW / 2;
  const toggleX = textStartX + openM.total + TOGGLE.gap;
  const toggleY = CY - TOGGLE.h / 2;
  const knobOffX = toggleX + TOGGLE.pad + TOGGLE.knobR;
  const knobOnX = toggleX + TOGGLE.w - TOGGLE.pad - TOGGLE.knobR;
  const knobY = CY;

  const heroStartX = CX - heroM.total / 2;
  const heroBaselineY = CY + 62;
  const iLetterHero = heroM.letters[3];
  const heroDotX = heroStartX + iLetterHero.cx;
  const heroDotY = heroBaselineY - 144;

  return {
    openM,
    heroM,
    textStartX,
    toggleX,
    toggleY,
    knobOffX,
    knobOnX,
    knobY,
    heroStartX,
    heroBaselineY,
    heroDotX,
    heroDotY,
  };
}

function drawHalftoneGrid(
  ctx: CanvasRenderingContext2D,
  waveProgress: number,
  flipProgress: number,
) {
  const spacing = 56;
  const cols = Math.ceil(W / spacing) + 2;
  const rows = Math.ceil(H / spacing) + 2;
  const startX = CX - ((cols - 1) * spacing) / 2;
  const startY = CY - ((rows - 1) * spacing) / 2;
  const waveFront = waveProgress * (DIAG_R + 420);

  for (let r = 0; r < rows; r++) {
    const y = startY + r * spacing;
    for (let c = 0; c < cols; c++) {
      const x = startX + c * spacing;
      const dist = Math.hypot(x - CX, y - CY);
      const local = clamp((waveFront - dist) / 360, 0, 1);
      if (local <= 0.005) continue;

      let radius = easeOutCubic(local) * (spacing * 0.74);
      if (flipProgress > 0) {
        const shrinkLocal = clamp((flipProgress * (DIAG_R + 420) - dist) / 320, 0, 1);
        radius *= 1 - easeInCubic(shrinkLocal);
      }
      if (radius > 0.4) {
        drawDot(ctx, x, y, radius, COLOR.accent);
      }
    }
  }
}

function renderOpenScene(ctx: CanvasRenderingContext2D, t: number, M: OpenMetrics) {
  ctx.fillStyle = COLOR.paper;
  ctx.fillRect(0, 0, W, H);

  const clickT = t - 0.5;
  const toggleProg = clickT > 0 ? spring(clickT, 340, 20) : 0;
  const toggleClamped = clamp(toggleProg, 0, 1.12);
  const trackExit = easeInCubic(invLerp(0.95, 1.25, t));

  const eyebrowAlpha = 1 - easeOutCubic(invLerp(0.85, 1.1, t));
  if (eyebrowAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = eyebrowAlpha;
    ctx.font = `600 20px ${FONT_FAMILY}`;
    ctx.fillStyle = COLOR.inkSoft;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AME DIGITAL · SAN MATEO', CX, CY - 118);
    ctx.restore();
  }

  if (trackExit < 0.99) {
    const s = 1 - trackExit * 0.35;
    ctx.save();
    ctx.globalAlpha = 1 - trackExit;
    ctx.translate(M.toggleX + TOGGLE.w / 2, M.toggleY + TOGGLE.h / 2);
    ctx.scale(s, s);
    roundRectPath(ctx, -TOGGLE.w / 2, -TOGGLE.h / 2, TOGGLE.w, TOGGLE.h, TOGGLE.h / 2);
    ctx.fillStyle = clickT >= 0 ? COLOR.accent : COLOR.paperMuted;
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const openBaseY = CY + 29;

  for (let i = 0; i < 3; i++) {
    const L = M.openM.letters[i];
    if (L.ch === ' ') continue;
    const letterOut = easeInCubic(invLerp(0.96 + i * 0.06, 1.3 + i * 0.06, t));
    if (letterOut >= 0.99) continue;

    const x = M.textStartX + L.cx - letterOut * 55;
    const y = openBaseY + letterOut * 78;
    const rot = -letterOut * (0.28 + i * 0.12);
    const sc = 1 - letterOut * 0.35;

    ctx.save();
    ctx.globalAlpha = 1 - letterOut;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(sc, sc);
    ctx.font = OPEN_FONT;
    ctx.fillStyle = COLOR.ink;
    ctx.fillText(L.ch, 0, 0);
    ctx.restore();
  }

  for (let j = 0; j < 6; j++) {
    const openL = M.openM.letters[j + 3];
    const heroL = M.heroM.letters[j];

    const delay = j * 0.035;
    const sp = t > 1.02 + delay ? spring(t - (1.02 + delay), 200, 17.5) : 0;

    const x = lerp(M.textStartX + openL.cx, M.heroStartX + heroL.cx, sp);
    const y = lerp(openBaseY, M.heroBaselineY, sp);
    const fontSize = lerp(84, 184, sp);
    const bend = Math.sin(clamp(sp, 0, 1) * Math.PI) * (j % 2 === 0 ? -0.06 : 0.06);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bend);
    ctx.font = `${Math.round(lerp(700, 800, clamp(sp, 0, 1)))} ${fontSize.toFixed(1)}px ${FONT_FAMILY}`;
    ctx.fillStyle = COLOR.ink;
    ctx.fillText(heroL.ch, 0, 0);
    ctx.restore();

    if (j === 3) {
      const oldDotAlpha = 1 - easeOutCubic(invLerp(1.0, 1.18, t));
      if (oldDotAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = oldDotAlpha;
        drawDot(ctx, x, y - fontSize * 0.77, fontSize * 0.072, COLOR.ink);
        ctx.restore();
      }
    }
  }
  ctx.restore();

  const knobX = lerp(M.knobOffX, M.knobOnX, toggleClamped);
  let dotX = knobX;
  let dotY = M.knobY;
  let dotR = TOGGLE.knobR;
  let dotColor: string = clickT >= 0 ? COLOR.paper : COLOR.accent;

  if (t >= 1.0) {
    const flyU = invLerp(1.0, 1.55, t);
    const flySp = spring(t - 1.0, 215, 17);
    const arcLift = Math.sin(clamp(flyU, 0, 1) * Math.PI) * -170;

    dotX = lerp(M.knobOnX, M.heroDotX, flySp);
    dotY = lerp(M.knobY, M.heroDotY, flySp) + arcLift;
    dotR = lerp(TOGGLE.knobR, 19, easeOutCubic(flyU));
    dotColor = COLOR.accent;
  }

  drawDot(ctx, dotX, dotY, dotR, dotColor);

  const cursorStartX = M.knobOffX + 190;
  const cursorStartY = M.knobY + 170;
  const cursorTargetX = M.knobOffX + 8;
  const cursorTargetY = M.knobY + 6;
  const cursorEndX = M.knobOnX + 260;
  const cursorEndY = M.knobY + 190;

  let curX = cursorStartX;
  let curY = cursorStartY;
  let curScale = 1;
  let curAlpha = 1;

  if (t < 0.48) {
    const u = easeOutCubic(invLerp(0.02, 0.46, t));
    curX = lerp(cursorStartX, cursorTargetX, u);
    curY = lerp(cursorStartY, cursorTargetY, u) - Math.sin(u * Math.PI) * 28;
  } else if (t < 0.68) {
    curX = cursorTargetX;
    curY = cursorTargetY;
    const press = Math.sin(invLerp(0.48, 0.62, t) * Math.PI);
    curScale = 1 - press * 0.14;
  } else {
    const u = easeInCubic(invLerp(0.68, 1.05, t));
    curX = lerp(cursorTargetX, cursorEndX, u);
    curY = lerp(cursorTargetY, cursorEndY, u);
    curAlpha = 1 - u;
  }

  drawCursor(ctx, curX, curY, curScale, curAlpha);
}

function renderSpringScene(ctx: CanvasRenderingContext2D, t: number, M: OpenMetrics) {
  ctx.fillStyle = COLOR.paper;
  ctx.fillRect(0, 0, W, H);

  if (t < 2.4) {
    const wordOut = easeInCubic(invLerp(2.0, 2.36, t));
    ctx.save();
    ctx.globalAlpha = 1 - wordOut;
    ctx.font = HERO_FONT;
    ctx.fillStyle = COLOR.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (let j = 0; j < 6; j++) {
      const heroL = M.heroM.letters[j];
      ctx.fillText(heroL.ch, M.heroStartX + heroL.cx, M.heroBaselineY + wordOut * (90 + j * 14));
    }
    ctx.restore();
  }

  const graphIn = easeOutCubic(invLerp(2.32, 2.58, t));
  const graphOut = easeInCubic(invLerp(4.25, 4.5, t));
  const graphAlpha = graphIn * (1 - graphOut);

  if (graphAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = graphAlpha;

    ctx.strokeStyle = COLOR.paperRule;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(GRAPH.left, GRAPH.baseY);
    ctx.lineTo(lerp(GRAPH.left, GRAPH.right, graphIn), GRAPH.baseY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(GRAPH.left, GRAPH.baseY + 24);
    ctx.lineTo(GRAPH.left, lerp(GRAPH.baseY, GRAPH.targetY - 150, graphIn));
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = COLOR.inkSoft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(GRAPH.left, GRAPH.targetY);
    ctx.lineTo(lerp(GRAPH.left, GRAPH.right, graphIn), GRAPH.targetY);
    ctx.stroke();
    ctx.restore();

    ctx.font = `600 18px ${FONT_FAMILY}`;
    ctx.fillStyle = COLOR.inkSoft;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ONLINE', GRAPH.left + 16, GRAPH.targetY - 24);
    ctx.fillText('OFFLINE', GRAPH.left, GRAPH.baseY + 42);

    const traceU = invLerp(GRAPH_T0, GRAPH_T1, t);
    if (traceU > 0) {
      const steps = Math.max(2, Math.floor(traceU * 220));
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * traceU;
        const p = graphPoint(u);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = COLOR.accent;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    const calloutSp = t > 2.95 ? spring(t - 2.95, 280, 19) : 0;
    if (calloutSp > 0.01) {
      const calloutY = GRAPH.targetY - 122 + (1 - calloutSp) * 34;
      ctx.save();
      ctx.globalAlpha = graphAlpha * clamp(calloutSp * 1.4, 0, 1);

      ctx.font = `800 104px ${FONT_FAMILY}`;
      ctx.fillStyle = COLOR.ink;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('1 PAGE', GRAPH.right, calloutY);

      ctx.font = `600 22px ${FONT_FAMILY}`;
      ctx.fillStyle = COLOR.accent;
      ctx.fillText('SERVICES · PRICES · HOURS', GRAPH.right, calloutY + 34);
      ctx.restore();
    }

    ctx.restore();
  }

  let dotX: number;
  let dotY: number;
  let dotR = 19;

  if (t < GRAPH_T0) {
    const jumpU = invLerp(2.0, GRAPH_T0, t);
    const easeU = easeInOutCubic(jumpU);
    dotX = lerp(M.heroDotX, GRAPH.left, easeU);
    dotY = lerp(M.heroDotY, GRAPH.baseY, easeU) - Math.sin(jumpU * Math.PI) * 230;
    dotR = lerp(19, 16, jumpU);
  } else if (t <= GRAPH_T1) {
    const p = graphPoint(invLerp(GRAPH_T0, GRAPH_T1, t));
    dotX = p.x;
    dotY = p.y;
    dotR = 16;
  } else {
    const prepU = easeInOutCubic(invLerp(GRAPH_T1, 4.5, t));
    const endP = graphPoint(1);
    dotX = endP.x;
    dotY = lerp(endP.y, CY, prepU);
    dotR = lerp(16, 20, prepU);
  }

  drawDot(ctx, dotX, dotY, dotR, COLOR.accent);
}

function renderShapeScene(ctx: CanvasRenderingContext2D, t: number) {
  if (t < 5.5) {
    ctx.fillStyle = COLOR.paper;
    ctx.fillRect(0, 0, W, H);

    const lineAlpha = 1 - easeOutCubic(invLerp(5.0, 5.2, t));
    if (lineAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = lineAlpha;
      ctx.strokeStyle = COLOR.paperRule;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(220, CY);
      ctx.lineTo(1700, CY);
      ctx.stroke();
      ctx.restore();
    }

    if (t < 5.0) {
      const shootU = invLerp(4.5, 5.0, t);
      const sp = spring(t - 4.5, 290, 17);
      const x = lerp(GRAPH.right, CX, sp);
      const stretch = 1 + Math.sin(shootU * Math.PI) * 1.4;
      drawMorphShape(ctx, x, CY, 40 * stretch, 40 / Math.sqrt(stretch), 20, 0, COLOR.accent);
    } else {
      const growU = easeInCubic(invLerp(5.0, 5.46, t));
      const size = lerp(40, DIAG_R * 2.2, growU);
      drawMorphShape(ctx, CX, CY, size, size, size / 2, 0, COLOR.accent);
    }
    return;
  }

  ctx.fillStyle = COLOR.accent;
  ctx.fillRect(0, 0, W, H);

  const sqIn = spring(t - 5.5, 260, 18);
  const rotSp = t > 6.0 ? spring(t - 6.0, 230, 17) : 0;
  const pillSp = t > 6.48 ? spring(t - 6.48, 220, 18) : 0;
  const fillBlackU = easeInCubic(invLerp(6.88, 7.22, t));

  const baseSize = 360 * clamp(sqIn, 0, 1.12);
  let shapeW = lerp(baseSize, 880, clamp(pillSp, 0, 1.06));
  let shapeH = lerp(baseSize, 240, clamp(pillSp, 0, 1.06));
  let shapeR = lerp(72, 120, clamp(pillSp, 0, 1));
  const angle = (Math.PI / 2) * rotSp;

  if (fillBlackU > 0) {
    shapeW = lerp(shapeW, DIAG_R * 2.3, fillBlackU);
    shapeH = lerp(shapeH, DIAG_R * 2.3, fillBlackU);
    shapeR = lerp(shapeR, 0, fillBlackU);
  }

  drawMorphShape(ctx, CX, CY, shapeW, shapeH, shapeR, angle, COLOR.black);

  if (t >= 6.95) {
    const coreSp = spring(t - 6.95, 290, 18);
    drawDot(ctx, CX, CY, 26 * clamp(coreSp, 0, 1.15), COLOR.accent);
  }
}

function renderTypeScene(ctx: CanvasRenderingContext2D, t: number) {
  ctx.fillStyle = COLOR.black;
  ctx.fillRect(0, 0, W, H);

  const orbitStr = 'MOBILE · SPEED · LOCAL · CLEAR · SAN MATEO · ';
  const chars = [...orbitStr];
  const n = chars.length;

  const baseSpin = (t - 7.5) * 0.55;
  const beatStep1 = t > 8.0 ? spring(t - 8.0, 220, 18) * 0.35 : 0;
  const beatStep2 = t > 8.5 ? spring(t - 8.5, 220, 18) * 0.35 : 0;
  const beatStep3 = t > 9.0 ? spring(t - 9.0, 220, 18) * 0.35 : 0;
  const totalAngle = baseSpin + beatStep1 + beatStep2 + beatStep3;

  const ringIn = spring(t - 7.5, 210, 17);
  const disperseU = invLerp(9.35, 10.0, t);
  const baseRadius = 330 * clamp(ringIn, 0, 1.08);

  const guideAlpha = (1 - easeOutCubic(disperseU)) * 0.25 * clamp(ringIn, 0, 1);
<<<<<<< HEAD
  const guideRadius = baseRadius - 56;
  if (guideAlpha > 0.01 && guideRadius > 0) {
=======
  if (guideAlpha > 0.01) {
>>>>>>> b3de8a68f8a30c558c01ca35424b9836169ce2e5
    ctx.save();
    ctx.globalAlpha = guideAlpha;
    ctx.strokeStyle = COLOR.white;
    ctx.lineWidth = 2;
    ctx.beginPath();
<<<<<<< HEAD
    ctx.arc(CX, CY, guideRadius, 0, Math.PI * 2);
=======
    ctx.arc(CX, CY, baseRadius - 56, 0, Math.PI * 2);
>>>>>>> b3de8a68f8a30c558c01ca35424b9836169ce2e5
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.font = `800 54px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < n; i++) {
    const ch = chars[i];
    if (ch === ' ') continue;

    const charAngle = (i / n) * Math.PI * 2 + totalAngle - Math.PI / 2;
    const stagger = (i % 7) * 0.03;
    const charDisp = easeInCubic(invLerp(9.3 + stagger, 9.96, t));

    const r = baseRadius + charDisp * 580;
    const x = CX + Math.cos(charAngle) * r;
    const y = CY + Math.sin(charAngle) * r;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(charAngle + Math.PI / 2);

    if (charDisp < 0.72) {
      const sc = lerp(1, 0.35, charDisp / 0.72);
      ctx.scale(sc, sc);
      ctx.globalAlpha = clamp(ringIn, 0, 1) * (1 - Math.max(0, (charDisp - 0.45) / 0.27));
      ctx.fillStyle = ch === '·' ? COLOR.accent : COLOR.white;
      ctx.fillText(ch, 0, 0);
    }

    if (charDisp > 0.35) {
      const dotA =
        clamp((charDisp - 0.35) / 0.35, 0, 1) * (1 - Math.max(0, (charDisp - 0.85) / 0.15));
      ctx.globalAlpha = dotA;
      drawDot(ctx, 0, 0, lerp(5, 11, charDisp), COLOR.accent);
    }

    ctx.restore();
  }
  ctx.restore();

  if (t > 9.55) {
    const seedU = easeOutCubic(invLerp(9.55, 10.0, t));
    drawHalftoneGrid(ctx, seedU * 0.18, 0);
  }

  const beatFrac = ((t - 7.5) % BEAT) / BEAT;
  const beatPulse = Math.exp(-beatFrac * 7) * 8;
  drawDot(ctx, CX, CY, 26 + beatPulse, COLOR.accent);
}

function renderRevealScene(ctx: CanvasRenderingContext2D, t: number) {
  ctx.fillStyle = COLOR.black;
  ctx.fillRect(0, 0, W, H);

  if (t < 11.4) {
    const waveP = lerp(0.18, 1.25, easeInOutCubic(invLerp(10.0, 10.85, t)));
    const flipP = invLerp(10.65, 11.35, t);
    drawHalftoneGrid(ctx, waveP, flipP);
  }

  if (t >= 10.95) {
    const s1 = spring(t - 11.0, 230, 19);
    const s2 = t > 11.2 ? spring(t - 11.2, 230, 19) : 0;
    const s3 = t > 11.42 ? spring(t - 11.42, 240, 19) : 0;
    const cardOut = easeInCubic(invLerp(13.0, 13.45, t));
    const cardAlpha = 1 - cardOut;

    ctx.save();
    ctx.globalAlpha = cardAlpha;

    ctx.save();
    const y1 = CY - 46 + (1 - s1) * 48 - cardOut * 30;
    ctx.globalAlpha = cardAlpha * clamp(s1 * 1.4, 0, 1);
    ctx.font = `800 132px ${FONT_FAMILY}`;
    ctx.fillStyle = COLOR.white;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const title = 'Ame Digital';
    const titleW = ctx.measureText(title).width;
    ctx.fillText(title, CX - 14, y1);
    const beatFrac = ((t - 11.0) % BEAT + BEAT) % BEAT / BEAT;
    const dotPulse = 1 + Math.exp(-beatFrac * 6) * 0.22;
    drawDot(ctx, CX + titleW / 2 + 12, y1 + 34, 18 * clamp(s1, 0, 1.1) * dotPulse, COLOR.accent);
    ctx.restore();

    if (s2 > 0.01) {
      ctx.save();
      const y2 = CY + 62 + (1 - s2) * 32 - cardOut * 20;
      ctx.globalAlpha = cardAlpha * clamp(s2 * 1.4, 0, 1);
      ctx.font = `500 44px ${FONT_FAMILY}`;
      ctx.fillStyle = COLOR.whiteSoft;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Websites for San Mateo.', CX, y2);
      ctx.restore();
    }

    if (s3 > 0.01) {
      ctx.save();
      const y3 = CY + 158 + (1 - s3) * 28 - cardOut * 14;
      ctx.globalAlpha = cardAlpha * clamp(s3 * 1.4, 0, 1);
      const pillW = 286;
      const pillH = 54;
      roundRectPath(ctx, CX - pillW / 2, y3 - pillH / 2, pillW, pillH, pillH / 2);
      ctx.strokeStyle = COLOR.accent;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = `700 22px ${FONT_FAMILY}`;
      ctx.fillStyle = COLOR.accent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('FREE LOCAL PILOT', CX, y3 + 1);
      ctx.restore();
    }

    ctx.restore();
  } else {
    const dotFade = 1 - easeOutCubic(invLerp(10.8, 11.05, t));
    drawDot(ctx, CX, CY, 26 * dotFade, COLOR.accent);
  }
}

function renderReturnScene(ctx: CanvasRenderingContext2D, t: number, M: OpenMetrics) {
  if (t < 14.0) {
    const u = invLerp(13.5, 14.0, t);
    ctx.fillStyle = u < 0.55 ? COLOR.black : COLOR.paper;
    ctx.fillRect(0, 0, W, H);

    const waveP = u < 0.55 ? lerp(0.1, 1.15, u / 0.55) : 1.15;
    const flipP = u < 0.55 ? 0 : (u - 0.55) / 0.45;
    drawHalftoneGrid(ctx, waveP, flipP);

    const dotX = lerp(CX + 380, CX, easeOutCubic(u));
    const dotY = lerp(CY - 12, CY, easeOutCubic(u));
    drawDot(ctx, dotX, dotY, 20, COLOR.accent);
    return;
  }

  ctx.fillStyle = COLOR.paper;
  ctx.fillRect(0, 0, W, H);

  if (t < 14.48) {
    const u = invLerp(14.0, 14.48, t);
    const revU = 1 - easeInOutCubic(u);
    const alpha = Math.sin(u * Math.PI);

    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = COLOR.paperRule;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(GRAPH.left, GRAPH.baseY);
    ctx.lineTo(GRAPH.right, GRAPH.baseY);
    ctx.stroke();

    const steps = Math.max(2, Math.floor(revU * 120));
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const su = (i / steps) * revU;
      const p = graphPoint(su);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = COLOR.accent;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    const p = graphPoint(revU);
    const blendToToggle = easeInCubic(invLerp(14.28, 14.48, t));
    drawDot(
      ctx,
      lerp(p.x, M.knobOffX, blendToToggle),
      lerp(p.y, M.knobY, blendToToggle),
      lerp(16, TOGGLE.knobR, blendToToggle),
      COLOR.accent,
    );
    return;
  }

  const settleU = invLerp(14.48, 14.96, t);
  const clampSp = clamp(spring(t - 14.48, 280, 22), 0, 1);

  ctx.save();
  ctx.globalAlpha = easeOutCubic(settleU);
  ctx.font = `600 20px ${FONT_FAMILY}`;
  ctx.fillStyle = COLOR.inkSoft;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AME DIGITAL · SAN MATEO', CX, CY - 118);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = easeOutCubic(settleU);
  const trScale = lerp(0.85, 1, clampSp);
  ctx.translate(M.toggleX + TOGGLE.w / 2, M.toggleY + TOGGLE.h / 2);
  ctx.scale(trScale, trScale);
  roundRectPath(ctx, -TOGGLE.w / 2, -TOGGLE.h / 2, TOGGLE.w, TOGGLE.h, TOGGLE.h / 2);
  ctx.fillStyle = COLOR.paperMuted;
  ctx.fill();
  ctx.restore();

  const openBaseY = CY + 29;
  ctx.save();
  ctx.globalAlpha = easeOutCubic(settleU);
  ctx.font = OPEN_FONT;
  ctx.fillStyle = COLOR.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < M.openM.letters.length; i++) {
    const L = M.openM.letters[i];
    if (L.ch === ' ') continue;
    const x = M.textStartX + L.cx;
    const y = openBaseY + (1 - clampSp) * 24;
    ctx.fillText(L.ch, x, y);
    if (i === 6) {
      drawDot(ctx, x, y - 84 * 0.77, 84 * 0.072, COLOR.ink);
    }
  }
  ctx.restore();

  drawDot(ctx, M.knobOffX, M.knobY, TOGGLE.knobR, COLOR.accent);

  const cursorStartX = M.knobOffX + 190;
  const cursorStartY = M.knobY + 170;
  const curU = easeOutCubic(invLerp(14.62, 14.98, t));
  drawCursor(
    ctx,
    lerp(cursorStartX + 40, cursorStartX, curU),
    lerp(cursorStartY + 40, cursorStartY, curU),
    1,
    curU,
  );
}

function drawFrame(ctx: CanvasRenderingContext2D, rawT: number, M: OpenMetrics) {
  const t = ((rawT % DURATION) + DURATION) % DURATION;
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  if (t < 2.0) renderOpenScene(ctx, t, M);
  else if (t < 4.5) renderSpringScene(ctx, t, M);
  else if (t < 7.5) renderShapeScene(ctx, t);
  else if (t < 10.0) renderTypeScene(ctx, t);
  else if (t < 13.5) renderRevealScene(ctx, t);
  else renderReturnScene(ctx, t, M);
  ctx.restore();
}

export default function StorefrontMotionReel() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let metrics = getOpenMetrics(ctx);
    drawFrame(ctx, 0, metrics);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        metrics = getOpenMetrics(ctx);
      });
    }

    let rafId = 0;
    let startNow: number | null = null;

    const tick = (now: number) => {
      if (startNow === null) startNow = now;
      const elapsed = Math.max(0, (now - startNow) / 1000);
      const loopT = elapsed % DURATION;
      drawFrame(ctx, loopT, metrics);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      className="wrap section motion-reel-section"
      aria-label="Ame Digital 15-second storefront motion reel"
    >
      <div className="motion-reel-head">
        <h2>Go online, built to feel effortless</h2>
        <p>A 15-second look at what a clear, phone-friendly local storefront puts in front of customers.</p>
      </div>

      <div className="motion-reel-frame">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="motion-reel-canvas"
          role="img"
          aria-label="Looping Ame Digital storefront animation: Go Online toggle, spring graph to 1 page with services, prices, and hours, kinetic words, and Ame Digital San Mateo end card"
        />
      </div>
    </section>
  );
}
