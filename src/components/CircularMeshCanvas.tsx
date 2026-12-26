import React, { useEffect, useRef } from 'react';

// Robotic Polar/Geodesic Wireframe Mesh Moth with Segmented Body, Circular Core & Subtle Haze
export const CircularMeshCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId: number;

    const resize = () => {
      const parent = canvas.parentElement || document.body;
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    window.addEventListener('resize', resize);
    resize();

    // ========================================================
    // Pre-rendered Texture Stamps for 60fps Performance
    // ========================================================
    const puffStamp = document.createElement('canvas');
    puffStamp.width = 128;
    puffStamp.height = 128;
    const pCtx = puffStamp.getContext('2d');
    if (pCtx) {
      const pGrad = pCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
      pGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      pGrad.addColorStop(0.3, 'rgba(240, 244, 255, 0.5)');
      pGrad.addColorStop(0.65, 'rgba(220, 228, 240, 0.14)');
      pGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      pCtx.fillStyle = pGrad;
      pCtx.fillRect(0, 0, 128, 128);
    }

    const nodeStamp = document.createElement('canvas');
    nodeStamp.width = 24;
    nodeStamp.height = 24;
    const nCtx = nodeStamp.getContext('2d');
    if (nCtx) {
      const nGrad = nCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
      nGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      nGrad.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
      nGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.22)');
      nGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      nCtx.fillStyle = nGrad;
      nCtx.fillRect(0, 0, 24, 24);
    }

    // Mesh topology constants
    const ringCount = 13;
    const spokeCount = 56; // Evenly divisible by 2 and 4 for exact bilateral symmetry
    const totalVertices = ringCount * spokeCount;

    // Pre-allocated flat vertex buffers (zero GC allocation per frame)
    const gridX = new Float32Array(totalVertices);
    const gridY = new Float32Array(totalVertices);

    // Precompute moth polar shape factor for each spoke angle & ring
    const baseProfile = new Float32Array(totalVertices);
    const wingMask = new Float32Array(totalVertices);

    // Wing pose: 0 = folded down like the Vaena logo, 1 = fully open (original pose).
    // The moth starts folded and opens its wings once when the page loads.
    const OPEN_SECONDS = 2.4;
    const OPEN_DELAY = 0.35;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let openAmount = reduceMotion ? 1 : 0;
    let profilePose = -1;

    // Folded pose matches the logo on the business card: forewings drooping down
    // and out, small hindwings tucked beside the abdomen.
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const wingCenters = (open: number) => ({
      fore: lerp(2.32, 0.96, open),
      apex: lerp(2.22, 0.84, open),
      hind: lerp(2.74, 1.84, open),
      foreAmp: lerp(1.25, 1.56, open),
      hindAmp: lerp(0.68, 1.04, open),
      hindWidth: lerp(0.26, 0.33, open),
    });

    const computeProfile = (open: number) => {
      const c = wingCenters(open);
      for (let i = 0; i < ringCount; i++) {
        const ringFrac = i / (ringCount - 1);
        const wingWeight = 0.25 + 0.75 * Math.pow(ringFrac, 0.72);

        for (let j = 0; j < spokeCount; j++) {
          const t = (j / spokeCount) * Math.PI * 2;
          const alpha = t <= Math.PI ? t : 2 * Math.PI - t;

          const forewing = Math.exp(-Math.pow((alpha - c.fore) / 0.37, 2)) * c.foreAmp;
          const apex = Math.exp(-Math.pow((alpha - c.apex) / 0.16, 2)) * 0.36;
          const hindwing = Math.exp(-Math.pow((alpha - c.hind) / c.hindWidth, 2)) * c.hindAmp;
          const abdomen = Math.exp(-Math.pow((alpha - Math.PI) / 0.30, 2)) * 0.42;
          const bodyBase = 0.35 + 0.14 * Math.cos(alpha) + 0.08 * Math.cos(2 * alpha);
          const antennaBase = Math.exp(-Math.pow((alpha - 0.16) / 0.07, 2)) * 0.18;

          const wings = (forewing + apex + hindwing) * wingWeight;
          const antSpread = antennaBase * Math.pow(ringFrac, 0.5);
          const abdomenSpread = abdomen * (0.45 + 0.55 * ringFrac);

          const idx = i * spokeCount + j;
          baseProfile[idx] = (bodyBase + wings + antSpread + abdomenSpread) / 1.60;
          wingMask[idx] = Math.min(1, (forewing + apex + hindwing) * 0.65);
        }
      }
      profilePose = open;
    };

    computeProfile(openAmount);

    const getOuterMothRadius = (t: number, maxRadius: number) => {
      const c = wingCenters(openAmount);
      const alpha = t <= Math.PI ? t : 2 * Math.PI - t;
      const forewing = Math.exp(-Math.pow((alpha - c.fore) / 0.37, 2)) * c.foreAmp;
      const apex = Math.exp(-Math.pow((alpha - c.apex) / 0.16, 2)) * 0.36;
      const hindwing = Math.exp(-Math.pow((alpha - c.hind) / c.hindWidth, 2)) * c.hindAmp;
      const abdomen = Math.exp(-Math.pow((alpha - Math.PI) / 0.30, 2)) * 0.42;
      const bodyBase = 0.35 + 0.14 * Math.cos(alpha) + 0.08 * Math.cos(2 * alpha);
      return (maxRadius * (bodyBase + forewing + apex + hindwing + abdomen)) / 1.60;
    };

    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.04);
      lastTime = now;
      elapsed += dt;

      if (openAmount < 1) {
        const raw = Math.min(1, Math.max(0, (elapsed - OPEN_DELAY) / OPEN_SECONDS));
        // ease in-out so the wings lift smoothly and settle softly
        openAmount = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      }
      if (openAmount !== profilePose) computeProfile(openAmount);

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const cx = width * 0.5;
      // On mobile, sit gently behind/below hero headline and CTA button
      const cy = isMobile ? height * 0.60 : height * 0.50;

      const maxBound = isMobile
        ? Math.min(width * 0.36, height * 0.23)
        : Math.min(width, height) * 0.30;
      const minBound = isMobile ? 16 : 22;

      // Slow organic wing breathing
      const breath = Math.sin(elapsed * 0.85);

      // ========================================================
      // 0. REDUCED ATMOSPHERIC HAZE (Keeps mesh structure crisp)
      // ========================================================
      ctx.save();
      const maxDimension = Math.max(width, height);

      // Subtle central ambient halo
      const ambientR = maxBound * 1.9;
      ctx.globalAlpha = 0.045 + breath * 0.008;
      ctx.drawImage(puffStamp, cx - ambientR, cy - ambientR, ambientR * 2, ambientR * 2);

      // Light drifting vapor puffs (reduced density & opacity)
      const puffCount = 20;
      const maxTravel = maxDimension * 0.42;
      const bottomCutoff = height * 0.70;

      for (let p = 0; p < puffCount; p++) {
        const angleSeed = (p / puffCount) * Math.PI * 2;
        const speed = 0.028 + (p % 5) * 0.004;
        const cycle = (elapsed * speed + p * 0.6180339) % 1;

        const outerR = getOuterMothRadius(angleSeed, maxBound);
        const dist = outerR * 0.45 + Math.pow(cycle, 0.9) * maxTravel;
        const upward = -Math.pow(cycle, 1.25) * 55;
        const swirlX = Math.sin(elapsed * 0.45 + p * 1.4) * (22 * cycle);
        const swirlY = Math.cos(elapsed * 0.4 + p * 1.8) * (16 * cycle);

        const px = cx + Math.sin(angleSeed) * dist * 1.18 + swirlX;
        const py = cy - Math.cos(angleSeed) * dist * 0.96 + upward + swirlY;
        const bottomFade = py > bottomCutoff ? Math.max(0, 1 - (py - bottomCutoff) / (height * 0.16)) : 1;

        const puffRadius = (60 + (p % 4) * 24 + cycle * 110) * (isMobile ? 0.7 : 1);
        const puffAlpha = Math.sin(cycle * Math.PI) * (0.018 + (p % 3) * 0.004) * bottomFade;

        if (puffAlpha > 0.001) {
          ctx.globalAlpha = puffAlpha;
          ctx.drawImage(puffStamp, px - puffRadius, py - puffRadius, puffRadius * 2, puffRadius * 2);
        }
      }

      // Subtle floating vapor motes
      const moteCount = 28;
      for (let m = 0; m < moteCount; m++) {
        const moteProgress = (elapsed * 0.032 + m * 0.381966) % 1;
        const moteAngle = (m * 2.399963) % (Math.PI * 2);
        const baseMothR = getOuterMothRadius(moteAngle, maxBound);

        const moteDist = baseMothR * 0.6 + moteProgress * (maxBound * 1.15);
        const moteUp = -Math.pow(moteProgress, 1.15) * 65;
        const mx = cx + Math.sin(moteAngle) * moteDist * 1.18 + Math.sin(elapsed * 0.7 + m) * 14;
        const my = cy - Math.cos(moteAngle) * moteDist * 0.96 + moteUp;
        const bottomFade = my > bottomCutoff ? Math.max(0, 1 - (my - bottomCutoff) / (height * 0.15)) : 1;

        const moteAlpha = Math.sin(moteProgress * Math.PI) * 0.14 * bottomFade;
        if (moteAlpha > 0.01) {
          ctx.globalAlpha = moteAlpha;
          ctx.drawImage(nodeStamp, mx - 3, my - 3, 6, 6);
        }
      }
      ctx.restore();

      // ========================================================
      // 1. COMPUTE POLAR / GEODESIC MOTH MESH VERTICES
      // ========================================================
      let minWingX = cx;
      let maxWingX = cx;

      for (let i = 0; i < ringCount; i++) {
        const ringFrac = i / (ringCount - 1);
        const normalizedDist = Math.pow(ringFrac, 0.90);
        const baseRadius = minBound + normalizedDist * (maxBound - minBound);

        // Slow wing breathing with subtle inner-to-outer wave phase
        const phase = ringFrac * 1.15;
        const ringBreath = Math.sin(elapsed * 0.85 - phase);
        const expansion = (0.065 + ringFrac * 0.045) * ringBreath;
        const currentRadius = baseRadius * (1 + expansion);

        for (let j = 0; j < spokeCount; j++) {
          const idx = i * spokeCount + j;
          const t = (j / spokeCount) * Math.PI * 2;
          const wMask = wingMask[idx];

          // Subtle mechanical wing articulation flutter
          const wingFlutter = Math.sin(elapsed * 1.1 - phase) * (0.025 + ringFrac * 0.03) * wMask;
          const r = currentRadius * (baseProfile[idx] + wingFlutter);

          const vx = cx + Math.sin(t) * r * 1.20;
          const vy = cy - Math.cos(t) * r * 0.96;

          gridX[idx] = vx;
          gridY[idx] = vy;

          if (vx < minWingX) minWingX = vx;
          if (vx > maxWingX) maxWingX = vx;
        }
      }

      // Dynamic light pulses:
      // 1) Outward radial ring pulse from thorax core (every ~3.8s)
      const pulsePhase = (elapsed * 0.26) % 1;
      const pulseActive = pulsePhase < 0.72;
      const pulseRingFrac = (pulsePhase / 0.72) * 1.15 - 0.08;

      // 2) Slow horizontal scanning light sweep across the wings (every ~6.5s)
      const scanCycle = (elapsed * 0.15) % 1;
      const scanSpan = maxWingX - minWingX + maxBound * 0.35;
      const scanX = (minWingX - maxBound * 0.175) + scanCycle * scanSpan;
      const scanWidth = Math.max(48, maxBound * 0.28);
      // Fade scan intensity smoothly at edges of sweep
      const scanEnvelope = Math.sin(scanCycle * Math.PI);

      // ========================================================
      // 2. DRAW ROBOTIC WIREFRAME MESH (RINGS, SPOKES, TRIANGLES)
      // ========================================================
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // A. Base Geodesic Cross-Diagonals (forming small triangle/quad cells)
      ctx.beginPath();
      for (let i = 0; i < ringCount - 1; i++) {
        for (let j = 0; j < spokeCount; j++) {
          // Alternating diagonal triangulation for geodesic robotic mesh look
          if ((i + j) % 2 === 0) {
            const idxA = i * spokeCount + j;
            const nextJ = (j + 1) % spokeCount;
            const idxB = (i + 1) * spokeCount + nextJ;
            ctx.moveTo(gridX[idxA], gridY[idxA]);
            ctx.lineTo(gridX[idxB], gridY[idxB]);
          }
        }
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // B. Radial Spokes (wing ribs radiating outward from core)
      ctx.beginPath();
      for (let j = 0; j < spokeCount; j++) {
        const startIdx = j;
        ctx.moveTo(gridX[startIdx], gridY[startIdx]);
        for (let i = 1; i < ringCount; i++) {
          const idx = i * spokeCount + j;
          ctx.lineTo(gridX[idx], gridY[idx]);
        }
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.085)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // C. Concentric Rings (base + outward travelling pulse glow)
      for (let i = 0; i < ringCount; i++) {
        const ringFrac = i / (ringCount - 1);
        const distFromPulse = pulseActive ? Math.abs(ringFrac - pulseRingFrac) : 1;
        const pulseBoost = distFromPulse < 0.16 ? Math.pow(1 - distFromPulse / 0.16, 2) * 0.34 : 0;

        ctx.beginPath();
        const rowStart = i * spokeCount;
        ctx.moveTo(gridX[rowStart], gridY[rowStart]);
        for (let j = 1; j < spokeCount; j++) {
          const idx = rowStart + j;
          ctx.lineTo(gridX[idx], gridY[idx]);
        }
        ctx.closePath();

        const ringAlpha = 0.09 + (1 - ringFrac) * 0.04 + pulseBoost;
        ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = pulseBoost > 0.12 ? 1.15 : 0.8;
        ctx.stroke();
      }

      // D. Scanning Sweep Wireframe Highlight Pass (illuminates cells under scan beam)
      if (scanEnvelope > 0.02) {
        ctx.beginPath();
        for (let i = 0; i < ringCount; i++) {
          for (let j = 0; j < spokeCount; j++) {
            const idx = i * spokeCount + j;
            const vx = gridX[idx];
            if (Math.abs(vx - scanX) < scanWidth) {
              const nextJ = (j + 1) % spokeCount;
              const nextIdx = i * spokeCount + nextJ;
              ctx.moveTo(vx, gridY[idx]);
              ctx.lineTo(gridX[nextIdx], gridY[nextIdx]);

              if (i < ringCount - 1) {
                const outerIdx = (i + 1) * spokeCount + j;
                ctx.moveTo(vx, gridY[idx]);
                ctx.lineTo(gridX[outerIdx], gridY[outerIdx]);
              }
            }
          }
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.22 * scanEnvelope).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
      ctx.restore();

      // ========================================================
      // 3. GLOWING NODES AT MESH INTERSECTIONS
      // ========================================================
      ctx.save();
      for (let i = 0; i < ringCount; i++) {
        const ringFrac = i / (ringCount - 1);
        const distFromPulse = pulseActive ? Math.abs(ringFrac - pulseRingFrac) : 1;
        const pulseBoost = distFromPulse < 0.16 ? Math.pow(1 - distFromPulse / 0.16, 2) * 0.55 : 0;

        for (let j = 0; j < spokeCount; j++) {
          // Keep inner rings sparser on nodes so center stays crisp; full outer rings
          if (i < 2 && j % 2 !== 0) continue;

          const idx = i * spokeCount + j;
          const vx = gridX[idx];
          const vy = gridY[idx];

          // Gentle node flicker
          const seed = i * 1.73 + j * 2.41;
          const flicker = 0.55 + 0.45 * Math.sin(elapsed * (1.4 + (j % 5) * 0.35) + seed);

          // Scanning sweep boost
          const dxScan = Math.abs(vx - scanX);
          const scanBoost =
            dxScan < scanWidth
              ? Math.pow(1 - dxScan / scanWidth, 2) * 0.55 * scanEnvelope
              : 0;

          const nodeAlpha = Math.min(1, (0.22 + (1 - ringFrac) * 0.12) * flicker + pulseBoost + scanBoost);
          const nodeDiameter = 5.5 + (pulseBoost + scanBoost) * 4.5;

          ctx.globalAlpha = nodeAlpha;
          ctx.drawImage(
            nodeStamp,
            vx - nodeDiameter * 0.5,
            vy - nodeDiameter * 0.5,
            nodeDiameter,
            nodeDiameter
          );
        }
      }
      ctx.restore();

      // ========================================================
      // 4. MECHANICAL SEGMENTED BODY & GLOWING CIRCULAR CORE
      // ========================================================
      ctx.save();
      const bodyScale = maxBound / 240;

      // A. Segmented Abdomen Armor Plates (stacked interlocking plates tapering down)
      const plateCount = 7;
      const abdomenStartY = cy + 16 * bodyScale;
      const plateStep = (maxBound * 0.52) / plateCount;

      for (let p = 0; p < plateCount; p++) {
        const frac = p / (plateCount - 1);
        const py = abdomenStartY + p * plateStep;
        const plateW = (24 - frac * 15) * bodyScale * (1 + breath * 0.02);
        const plateH = plateStep * 0.82;

        // Tapered trapezoidal plate silhouette
        ctx.beginPath();
        ctx.moveTo(cx - plateW * 0.85, py);
        ctx.lineTo(cx + plateW * 0.85, py);
        ctx.lineTo(cx + plateW, py + plateH * 0.55);
        ctx.lineTo(cx + plateW * 0.65, py + plateH);
        ctx.lineTo(cx - plateW * 0.65, py + plateH);
        ctx.lineTo(cx - plateW, py + plateH * 0.55);
        ctx.closePath();

        ctx.fillStyle = 'rgba(6, 6, 6, 0.88)';
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.24 - frac * 0.06).toFixed(2)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Central spine joint line & lateral micro-rivets
        ctx.beginPath();
        ctx.moveTo(cx, py + 2);
        ctx.lineTo(cx, py + plateH - 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.stroke();

        ctx.globalAlpha = 0.6;
        ctx.drawImage(nodeStamp, cx - plateW * 0.55 - 2.5, py + plateH * 0.5 - 2.5, 5, 5);
        ctx.drawImage(nodeStamp, cx + plateW * 0.55 - 2.5, py + plateH * 0.5 - 2.5, 5, 5);
        ctx.globalAlpha = 1;
      }

      // B. Upper Head & Collar Segment Plates
      const headPlateY = cy - 26 * bodyScale;
      const headW = 16 * bodyScale;
      const headH = 14 * bodyScale;
      ctx.beginPath();
      ctx.moveTo(cx - headW * 0.7, headPlateY);
      ctx.lineTo(cx + headW * 0.7, headPlateY);
      ctx.lineTo(cx + headW, headPlateY + headH);
      ctx.lineTo(cx - headW, headPlateY + headH);
      ctx.closePath();
      ctx.fillStyle = 'rgba(6, 6, 6, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // C. Glowing Circular Thorax Core
      const coreOuterR = (20 + breath * 1.5) * bodyScale;
      const coreInnerR = (11 + breath * 1.2) * bodyScale;

      // Radial core aura
      const auraR = coreOuterR * 3.4;
      ctx.globalAlpha = 0.28 + breath * 0.05;
      ctx.drawImage(puffStamp, cx - auraR, cy - auraR, auraR * 2, auraR * 2);
      ctx.globalAlpha = 1;

      // Dark mechanical housing ring
      ctx.beginPath();
      ctx.arc(cx, cy, coreOuterR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(5, 5, 5, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Precision reticle ticks around circular core
      ctx.beginPath();
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2 + elapsed * 0.15;
        const r1 = coreOuterR * 0.76;
        const r2 = coreOuterR * 0.95;
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Bright glowing circular core
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreInnerR);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      coreGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.55)');
      coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreInnerR, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, coreInnerR * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // ========================================================
      // 5. JOINTED MECHANICAL ANTENNAE (Short Connected Segments)
      // ========================================================
      const antennaSegments = 7;
      const segBaseLen = maxBound * 0.068;
      const antRootY = headPlateY + 2;

      for (const side of [-1, 1]) {
        let ax = cx + side * 6 * bodyScale;
        let ay = antRootY;
        const sway = Math.sin(elapsed * 1.1 + side * 0.4) * 0.04;

        // Angles in radians relative to upward vertical (-PI/2)
        const jointAngles = [0.22, 0.36, 0.52, 0.62, 0.55, 0.38, 0.16];

        ctx.beginPath();
        ctx.moveTo(ax, ay);

        const jointX: number[] = [ax];
        const jointY: number[] = [ay];

        for (let s = 0; s < antennaSegments; s++) {
          const angleOffset = side * (jointAngles[s] + sway * (s / antennaSegments));
          const dirAngle = -Math.PI / 2 + angleOffset;
          const len = segBaseLen * (1 - s * 0.07);
          ax += Math.cos(dirAngle) * len;
          ay += Math.sin(dirAngle) * len;
          ctx.lineTo(ax, ay);
          jointX.push(ax);
          jointY.push(ay);
        }

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        // Small glowing robotic joint nodes at each segment connection
        for (let s = 0; s < jointX.length; s++) {
          const isTip = s === jointX.length - 1;
          const jSize = isTip ? 8.5 : 5.5;
          ctx.globalAlpha = isTip ? 0.95 : 0.65;
          ctx.drawImage(nodeStamp, jointX[s] - jSize * 0.5, jointY[s] - jSize * 0.5, jSize, jSize);
        }
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      id="circular-mesh-canvas"
      ref={canvasRef}
      className="hero-circular-mesh"
      aria-hidden="true"
    />
  );
};
