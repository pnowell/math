export interface Vec2 {
  x: number;
  y: number;
}

export interface ProofGeometry {
  // Right triangle vertices (hypotenuse AB horizontal at y=0, C on upper semicircle)
  A: Vec2;
  B: Vec2;
  C: Vec2;
  // c-square bottom corners (D below B, E below A)
  D: Vec2;
  E: Vec2;
  // Altitude foot H on AB, bottom K on ED
  H: Vec2;
  K: Vec2;
  // a-square outer corners (F off C, G off A)
  F: Vec2;
  G: Vec2;
  // b-square outer corners (J off C, M off B)
  J: Vec2;
  M: Vec2;
  // Side lengths (with c = 1)
  a: number;
  b: number;
  c: number;
  alpha: number;
}

export type ProofMode =
  | 'squares'
  | 'colored-regions'
  | 'blue-congruent'
  | 'blue-shear-a'
  | 'blue-shear-c'
  | 'blue-shear-pair'
  | 'blue-equal'
  | 'green-congruent'
  | 'green-shear-b'
  | 'green-shear-c'
  | 'green-shear-pair'
  | 'green-equal'
  | 'interactive';

export function computeGeometry(alpha: number): ProofGeometry {
  const A: Vec2 = { x: -0.5, y: 0 };
  const B: Vec2 = { x: 0.5, y: 0 };
  const C: Vec2 = { x: 0.5 * Math.cos(alpha), y: -0.5 * Math.sin(alpha) };

  const D: Vec2 = { x: 0.5, y: 1 };
  const E: Vec2 = { x: -0.5, y: 1 };
  const H: Vec2 = { x: C.x, y: 0 };
  const K: Vec2 = { x: C.x, y: 1 };

  // Outward normal for AC (pointing up-left in screen coords where +y is down)
  const na: Vec2 = { x: C.y, y: -(C.x + 0.5) };
  const F: Vec2 = { x: C.x + na.x, y: C.y + na.y };
  const G: Vec2 = { x: A.x + na.x, y: A.y + na.y };

  // Outward normal for BC (pointing up-right in screen coords)
  const nb: Vec2 = { x: -C.y, y: C.x - 0.5 };
  const J: Vec2 = { x: C.x + nb.x, y: C.y + nb.y };
  const M: Vec2 = { x: B.x + nb.x, y: B.y + nb.y };

  const a = Math.hypot(C.x - A.x, C.y - A.y);
  const b = Math.hypot(C.x - B.x, C.y - B.y);
  return { A, B, C, D, E, H, K, F, G, J, M, a, b, c: 1, alpha };
}

export function lerpPt(p: Vec2, q: Vec2, t: number): Vec2 {
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
}

export function rotatePt(p: Vec2, center: Vec2, rad: number): Vec2 {
  const dx = p.x - center.x;
  const dy = p.y - center.y;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return {
    x: center.x + dx * c - dy * s,
    y: center.y + dx * s + dy * c,
  };
}

export function easeInOutCubic(t: number): number {
  const u = Math.min(Math.max(t, 0), 1);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

/** Smooth ping-pong with dwell pauses at both ends (0 and 1). */
export function pingPongPause(cycleSeconds: number, period = 4.8): number {
  const u = ((cycleSeconds % period) + period) % period / period;
  if (u < 0.16) return 0;
  if (u < 0.48) return easeInOutCubic((u - 0.16) / 0.32);
  if (u < 0.66) return 1;
  if (u < 0.98) return 1 - easeInOutCubic((u - 0.66) / 0.32);
  return 0;
}

export interface Palette {
  bg: string;
  stroke: string;
  strokeSoft: string;
  label: string;
  blueFill: string;
  blueBorder: string;
  greenFill: string;
  greenBorder: string;
  triFill: string;
  triFillAlt: string;
  triStroke: string;
  guide: string;
  handleFill: string;
  handleRing: string;
  arcGuide: string;
}

export function getProofPalette(): Palette {
  const isLight = document.documentElement.dataset.theme === 'light';
  if (isLight) {
    return {
      bg: '#ffffff',
      stroke: '#1e293b',
      strokeSoft: 'rgba(30, 41, 59, 0.35)',
      label: '#0f172a',
      blueFill: 'rgba(99, 102, 241, 0.24)',
      blueBorder: 'rgba(79, 70, 229, 0.55)',
      greenFill: 'rgba(34, 197, 94, 0.26)',
      greenBorder: 'rgba(21, 128, 61, 0.55)',
      triFill: 'rgba(180, 145, 70, 0.52)',
      triFillAlt: 'rgba(180, 145, 70, 0.24)',
      triStroke: '#92671d',
      guide: 'rgba(2, 132, 199, 0.55)',
      handleFill: '#0284c7',
      handleRing: 'rgba(2, 132, 199, 0.22)',
      arcGuide: 'rgba(15, 23, 42, 0.18)',
    };
  }
  return {
    bg: '#0d1526',
    stroke: '#cbd5e1',
    strokeSoft: 'rgba(203, 213, 225, 0.3)',
    label: '#f1f5f9',
    blueFill: 'rgba(129, 140, 248, 0.28)',
    blueBorder: 'rgba(165, 180, 252, 0.55)',
    greenFill: 'rgba(74, 222, 128, 0.24)',
    greenBorder: 'rgba(134, 239, 172, 0.55)',
    triFill: 'rgba(217, 179, 98, 0.56)',
    triFillAlt: 'rgba(217, 179, 98, 0.22)',
    triStroke: '#fbbf24',
    guide: 'rgba(56, 189, 248, 0.65)',
    handleFill: '#38bdf8',
    handleRing: 'rgba(56, 189, 248, 0.26)',
    arcGuide: 'rgba(148, 163, 184, 0.26)',
  };
}

export interface ViewportTransform {
  scale: number;
  ox: number;
  oy: number;
  toScreen: (p: Vec2) => Vec2;
  toWorld: (x: number, y: number) => Vec2;
}

/**
 * Stable bounding-box fit so dragging the right-angle apex never causes the
 * whole diagram to jitter or rescale unexpectedly.
 */
export function makeViewport(width: number, height: number): ViewportTransform {
  // Fixed safe world bounds covering all alpha in [0.18*pi, 0.82*pi]:
  // x in [-1.05, +1.05] (span 2.1), y in [-1.25, +1.18] (span 2.43)
  const worldW = 2.15;
  const worldH = 2.48;
  const pad = 16;
  const scale = Math.min((width - pad * 2) / worldW, (height - pad * 2) / worldH);
  const ox = width * 0.5;
  const oy = height * 0.5 + 0.04 * scale;

  return {
    scale,
    ox,
    oy,
    toScreen: (p: Vec2) => ({ x: ox + p.x * scale, y: oy + p.y * scale }),
    toWorld: (x: number, y: number) => ({ x: (x - ox) / scale, y: (y - oy) / scale }),
  };
}

function drawPoly(
  ctx: CanvasRenderingContext2D,
  vp: ViewportTransform,
  pts: Vec2[],
  fill?: string,
  stroke?: string,
  lineWidth = 1.5
) {
  if (pts.length === 0) return;
  ctx.beginPath();
  const s0 = vp.toScreen(pts[0]);
  ctx.moveTo(s0.x, s0.y);
  for (let i = 1; i < pts.length; i++) {
    const si = vp.toScreen(pts[i]);
    ctx.lineTo(si.x, si.y);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function drawDashedLine(
  ctx: CanvasRenderingContext2D,
  vp: ViewportTransform,
  p: Vec2,
  q: Vec2,
  color: string,
  lineWidth = 1.5
) {
  const sp = vp.toScreen(p);
  const sq = vp.toScreen(q);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(sp.x, sp.y);
  ctx.lineTo(sq.x, sq.y);
  ctx.stroke();
  ctx.restore();
}

function drawBaseScaffold(
  ctx: CanvasRenderingContext2D,
  vp: ViewportTransform,
  g: ProofGeometry,
  pal: Palette,
  showAltitude: boolean
) {
  // Three squares + right triangle outlines
  drawPoly(ctx, vp, [g.A, g.C, g.F, g.G], undefined, pal.stroke, 1.5);
  drawPoly(ctx, vp, [g.B, g.C, g.J, g.M], undefined, pal.stroke, 1.5);
  drawPoly(ctx, vp, [g.A, g.B, g.D, g.E], undefined, pal.stroke, 1.5);
  drawPoly(ctx, vp, [g.A, g.B, g.C], undefined, pal.stroke, 1.75);

  if (showAltitude) {
    const sc = vp.toScreen(g.C);
    const sk = vp.toScreen(g.K);
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(sc.x, sc.y);
    ctx.lineTo(sk.x, sk.y);
    ctx.stroke();
  }

  // Labels a, b, c
  ctx.fillStyle = pal.label;
  ctx.font = '600 14px -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const midFG = lerpPt(g.F, g.G, 0.5);
  const midAC = lerpPt(g.A, g.C, 0.5);
  const dirA = { x: midFG.x - midAC.x, y: midFG.y - midAC.y };
  const lenA = Math.hypot(dirA.x, dirA.y) || 1;
  const labA = vp.toScreen({
    x: midFG.x + (dirA.x / lenA) * 0.12,
    y: midFG.y + (dirA.y / lenA) * 0.12,
  });
  ctx.fillText('a', labA.x, labA.y);

  const midJM = lerpPt(g.J, g.M, 0.5);
  const midBC = lerpPt(g.B, g.C, 0.5);
  const dirB = { x: midJM.x - midBC.x, y: midJM.y - midBC.y };
  const lenB = Math.hypot(dirB.x, dirB.y) || 1;
  const labB = vp.toScreen({
    x: midJM.x + (dirB.x / lenB) * 0.12,
    y: midJM.y + (dirB.y / lenB) * 0.12,
  });
  ctx.fillText('b', labB.x, labB.y);

  const labC = vp.toScreen({ x: 0, y: 1.13 });
  ctx.fillText('c', labC.x, labC.y);
}

export interface RenderOptions {
  mode: ProofMode;
  alpha: number;
  /** Animation phase in [0, 1] for single-step modes, or [0, 1] full timeline for 'interactive' */
  t: number;
  /** Whether to draw the draggable semicircle handle at C */
  showHandle?: boolean;
  /** Highlight handle when hovered/dragged */
  handleActive?: boolean;
}

/**
 * Render any constrained step or the full interactive Euclid's proof onto a canvas.
 */
export function renderPythagoreanProof(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  opts: RenderOptions
): { vp: ViewportTransform; geom: ProofGeometry } {
  const pal = getProofPalette();

  // Side-by-side synchronized shearing pairs (e.g. blue-shear-pair / green-shear-pair)
  if (opts.mode === 'blue-shear-pair' || opts.mode === 'green-shear-pair') {
    const leftMode: ProofMode = opts.mode === 'blue-shear-pair' ? 'blue-shear-a' : 'green-shear-b';
    const rightMode: ProofMode = opts.mode === 'blue-shear-pair' ? 'blue-shear-c' : 'green-shear-c';
    const halfW = width * 0.5;

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, halfW, height);
    ctx.clip();
    const leftRes = renderPythagoreanProof(ctx, halfW, height, { ...opts, mode: leftMode });
    ctx.restore();

    ctx.save();
    ctx.translate(halfW, 0);
    ctx.beginPath();
    ctx.rect(0, 0, halfW, height);
    ctx.clip();
    renderPythagoreanProof(ctx, halfW, height, { ...opts, mode: rightMode });
    ctx.restore();

    // Subtle equals sign centered between the two equal-area shearing triangles
    ctx.fillStyle = pal.label;
    ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('=', halfW, height * 0.5);

    return leftRes;
  }

  const vp = makeViewport(width, height);
  const g = computeGeometry(opts.alpha);

  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle semicircle guide when interactive handle is enabled
  if (opts.showHandle) {
    const center = vp.toScreen({ x: 0, y: 0 });
    const radius = 0.5 * vp.scale;
    ctx.save();
    ctx.strokeStyle = pal.arcGuide;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, Math.PI, Math.PI * 2, false);
    ctx.stroke();
    ctx.restore();
  }

  const showAltitude = opts.mode !== 'squares';

  // Mode-specific fills & animated triangles (drawn beneath crisp outlines)
  switch (opts.mode) {
    case 'squares':
      break;

    case 'colored-regions':
      drawPoly(ctx, vp, [g.A, g.C, g.F, g.G], pal.blueFill);
      drawPoly(ctx, vp, [g.A, g.H, g.K, g.E], pal.blueFill);
      drawPoly(ctx, vp, [g.B, g.C, g.J, g.M], pal.greenFill);
      drawPoly(ctx, vp, [g.H, g.B, g.D, g.K], pal.greenFill);
      break;

    case 'blue-congruent': {
      // Static silhouettes of both congruent triangles + rotating triangle between them
      drawPoly(ctx, vp, [g.G, g.A, g.B], pal.triFillAlt, pal.strokeSoft, 1);
      drawPoly(ctx, vp, [g.C, g.A, g.E], pal.triFillAlt, pal.strokeSoft, 1);
      const ang = opts.t * (Math.PI / 2);
      const rG = rotatePt(g.G, g.A, ang);
      const rB = rotatePt(g.B, g.A, ang);
      drawPoly(ctx, vp, [rG, g.A, rB], pal.triFill, pal.triStroke, 1.75);
      // Pivot dot at A
      const pA = vp.toScreen(g.A);
      ctx.fillStyle = pal.triStroke;
      ctx.beginPath();
      ctx.arc(pA.x, pA.y, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'blue-shear-a': {
      // Shear triangle GAB -> GAC along line F-C-B (parallel to base GA)
      drawDashedLine(ctx, vp, g.F, g.B, pal.guide, 1.5);
      const apex = lerpPt(g.B, g.C, opts.t);
      drawPoly(ctx, vp, [g.G, g.A, apex], pal.triFill, pal.triStroke, 1.75);
      break;
    }

    case 'blue-shear-c': {
      // Shear triangle CAE -> HAE along altitude C-H-K (parallel to base AE)
      drawDashedLine(ctx, vp, g.C, g.K, pal.guide, 1.5);
      const apex = lerpPt(g.C, g.H, opts.t);
      drawPoly(ctx, vp, [apex, g.A, g.E], pal.triFill, pal.triStroke, 1.75);
      break;
    }

    case 'blue-equal':
      drawPoly(ctx, vp, [g.A, g.C, g.F, g.G], pal.blueFill);
      drawPoly(ctx, vp, [g.A, g.H, g.K, g.E], pal.blueFill);
      drawPoly(ctx, vp, [g.G, g.A, g.C], pal.triFillAlt, pal.triStroke, 1.25);
      drawPoly(ctx, vp, [g.H, g.A, g.E], pal.triFillAlt, pal.triStroke, 1.25);
      break;

    case 'green-congruent': {
      drawPoly(ctx, vp, [g.M, g.B, g.A], pal.triFillAlt, pal.strokeSoft, 1);
      drawPoly(ctx, vp, [g.C, g.B, g.D], pal.triFillAlt, pal.strokeSoft, 1);
      const ang = -opts.t * (Math.PI / 2);
      const rM = rotatePt(g.M, g.B, ang);
      const rA = rotatePt(g.A, g.B, ang);
      drawPoly(ctx, vp, [rM, g.B, rA], pal.triFill, pal.triStroke, 1.75);
      const pB = vp.toScreen(g.B);
      ctx.fillStyle = pal.triStroke;
      ctx.beginPath();
      ctx.arc(pB.x, pB.y, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'green-shear-b': {
      drawDashedLine(ctx, vp, g.J, g.A, pal.guide, 1.5);
      const apex = lerpPt(g.A, g.C, opts.t);
      drawPoly(ctx, vp, [g.M, g.B, apex], pal.triFill, pal.triStroke, 1.75);
      break;
    }

    case 'green-shear-c': {
      drawDashedLine(ctx, vp, g.C, g.K, pal.guide, 1.5);
      const apex = lerpPt(g.C, g.H, opts.t);
      drawPoly(ctx, vp, [apex, g.B, g.D], pal.triFill, pal.triStroke, 1.75);
      break;
    }

    case 'green-equal':
      drawPoly(ctx, vp, [g.B, g.C, g.J, g.M], pal.greenFill);
      drawPoly(ctx, vp, [g.H, g.B, g.D, g.K], pal.greenFill);
      drawPoly(ctx, vp, [g.M, g.B, g.C], pal.triFillAlt, pal.triStroke, 1.25);
      drawPoly(ctx, vp, [g.H, g.B, g.D], pal.triFillAlt, pal.triStroke, 1.25);
      break;

    case 'interactive': {
      // Full continuous timeline in t in [0, 1]:
      // [0.00 - 0.14]: Blue shear 1 (GAC -> GAB)
      // [0.14 - 0.30]: Blue rotate +90° around A (GAB -> CAE)
      // [0.30 - 0.44]: Blue shear 2 (CAE -> HAE)
      // [0.44 - 0.50]: Blue regions confirmed (fill both blue regions)
      // [0.50 - 0.64]: Green shear 1 (MBC -> MBA)
      // [0.64 - 0.80]: Green rotate -90° around B (MBA -> CBD)
      // [0.80 - 0.94]: Green shear 2 (CBD -> HBD)
      // [0.94 - 1.00]: Final reveal (both blue and green filled)
      const u = Math.min(Math.max(opts.t, 0), 1);

      if (u >= 0.44) {
        drawPoly(ctx, vp, [g.A, g.C, g.F, g.G], pal.blueFill);
        drawPoly(ctx, vp, [g.A, g.H, g.K, g.E], pal.blueFill);
      } else {
        drawPoly(ctx, vp, [g.A, g.C, g.F, g.G], pal.blueFill);
      }

      if (u >= 0.94) {
        drawPoly(ctx, vp, [g.B, g.C, g.J, g.M], pal.greenFill);
        drawPoly(ctx, vp, [g.H, g.B, g.D, g.K], pal.greenFill);
      } else if (u >= 0.5) {
        drawPoly(ctx, vp, [g.B, g.C, g.J, g.M], pal.greenFill);
      }

      if (u < 0.14) {
        const s = easeInOutCubic(u / 0.14);
        drawDashedLine(ctx, vp, g.F, g.B, pal.guide, 1.5);
        const apex = lerpPt(g.C, g.B, s);
        drawPoly(ctx, vp, [g.G, g.A, apex], pal.triFill, pal.triStroke, 1.75);
      } else if (u < 0.3) {
        const s = easeInOutCubic((u - 0.14) / 0.16);
        const ang = s * (Math.PI / 2);
        const rG = rotatePt(g.G, g.A, ang);
        const rB = rotatePt(g.B, g.A, ang);
        drawPoly(ctx, vp, [rG, g.A, rB], pal.triFill, pal.triStroke, 1.75);
      } else if (u < 0.44) {
        const s = easeInOutCubic((u - 0.3) / 0.14);
        drawDashedLine(ctx, vp, g.C, g.K, pal.guide, 1.5);
        const apex = lerpPt(g.C, g.H, s);
        drawPoly(ctx, vp, [apex, g.A, g.E], pal.triFill, pal.triStroke, 1.75);
      } else if (u < 0.5) {
        drawPoly(ctx, vp, [g.H, g.A, g.E], pal.triFillAlt, pal.triStroke, 1.4);
      } else if (u < 0.64) {
        const s = easeInOutCubic((u - 0.5) / 0.14);
        drawDashedLine(ctx, vp, g.J, g.A, pal.guide, 1.5);
        const apex = lerpPt(g.C, g.A, s);
        drawPoly(ctx, vp, [g.M, g.B, apex], pal.triFill, pal.triStroke, 1.75);
      } else if (u < 0.8) {
        const s = easeInOutCubic((u - 0.64) / 0.16);
        const ang = -s * (Math.PI / 2);
        const rM = rotatePt(g.M, g.B, ang);
        const rA = rotatePt(g.A, g.B, ang);
        drawPoly(ctx, vp, [rM, g.B, rA], pal.triFill, pal.triStroke, 1.75);
      } else if (u < 0.94) {
        const s = easeInOutCubic((u - 0.8) / 0.14);
        drawDashedLine(ctx, vp, g.C, g.K, pal.guide, 1.5);
        const apex = lerpPt(g.C, g.H, s);
        drawPoly(ctx, vp, [apex, g.B, g.D], pal.triFill, pal.triStroke, 1.75);
      }
      break;
    }
  }

  drawBaseScaffold(ctx, vp, g, pal, showAltitude);

  // Draggable right-angle apex handle at C
  if (opts.showHandle) {
    const pC = vp.toScreen(g.C);
    ctx.fillStyle = pal.handleRing;
    ctx.beginPath();
    ctx.arc(pC.x, pC.y, opts.handleActive ? 16 : 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.handleFill;
    ctx.beginPath();
    ctx.arc(pC.x, pC.y, opts.handleActive ? 7.5 : 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = pal.bg;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  return { vp, geom: g };
}

export function interactiveStageCaption(t: number): string {
  if (t < 0.14) return 'Blue (a²): Shearing half of a² along the parallel line';
  if (t < 0.3) return 'Blue (a²): Rotating 90° around corner A (congruent triangle)';
  if (t < 0.44) return 'Blue (a²): Shearing into half of the left c² rectangle';
  if (t < 0.5) return 'Blue (a²): Area of a² equals the left blue rectangle';
  if (t < 0.64) return 'Green (b²): Shearing half of b² along the parallel line';
  if (t < 0.8) return 'Green (b²): Rotating 90° around corner B (congruent triangle)';
  if (t < 0.94) return 'Green (b²): Shearing into half of the right c² rectangle';
  return 'Complete: a² + b² = c²';
}
