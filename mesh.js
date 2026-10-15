// Reactive Mitochondria / Bio-Synthetic AI Concentric Ring Organism - High-Def Smooth & Vivid
(function () {
  const canvas = document.getElementById('circular-mesh-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2); // crisp HiDPI
  let animationFrameId;

  function resize() {
    const parent = canvas.parentElement || document.body;
    width = parent.clientWidth || window.innerWidth;
    height = parent.clientHeight || window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  resize();

  // 15 persistent, consistent rings
  const ringCount = 15;
  const numSegments = 320; // Silky smooth sub-degree interpolation
  const startTime = performance.now();

  function render(now) {
    const elapsed = (now - startTime) * 0.001; // elapsed seconds

    ctx.clearRect(0, 0, width, height);

    // Exact geometric center of the landing section
    const cx = width * 0.5;
    const cy = height * 0.5;

    // Viewport-based radius scale (more compact & elegant)
    const maxBound = Math.min(width, height) * 0.32;
    const minBound = 16;

    // Silky organic breathing respiration curve (smooth biological cadence)
    // Smooth harmonic synthesis for fluid, continuous inhale / exhale
    const breathBase = Math.sin(elapsed * 1.2);
    // Smooth non-linear softening
    const organismPulse = Math.sign(breathBase) * Math.pow(Math.abs(breathBase), 0.85);

    // 1. Radiant Central Mitochondrial Nucleus (Pops with luminous white bloom)
    const nucleusRadius = 12 + organismPulse * 5;

    // Soft ambient bloom
    const ambientGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, nucleusRadius * 3.5);
    ambientGrad.addColorStop(0, `rgba(255, 255, 255, ${0.4 + organismPulse * 0.15})`);
    ambientGrad.addColorStop(0.25, `rgba(255, 255, 255, ${0.15 + organismPulse * 0.08})`);
    ambientGrad.addColorStop(0.65, `rgba(255, 255, 255, ${0.03 + organismPulse * 0.02})`);
    ambientGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.save();
    ctx.fillStyle = ambientGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, nucleusRadius * 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Intense glowing nucleus core
    const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, nucleusRadius);
    coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    coreGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.6)');
    coreGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, nucleusRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. High-Contrast, Persistent Concentric Rings with Luminous Bloom
    for (let i = 0; i < ringCount; i++) {
      const ringFraction = i / (ringCount - 1); // 0 (innermost) to 1 (outermost)

      // Natural parabolic distribution of spacing
      const normalizedDist = Math.pow(ringFraction, 0.88);
      const baseRadius = minBound + normalizedDist * (maxBound - minBound);

      // Phase delay between inner and outer membranes for continuous fluid wave
      const phase = ringFraction * 1.5;
      const ringPulse = Math.sin(elapsed * 1.2 - phase);
      const smoothPulse = Math.sign(ringPulse) * Math.pow(Math.abs(ringPulse), 0.88);

      // Elastic expansion scale
      const expansion = (0.20 - ringFraction * 0.09) * smoothPulse;
      const currentRadius = baseRadius * (1 + expansion);

      // Silky, low-frequency membrane harmonics (gentle organic swelling)
      const f1 = 3; // broad 3-lobe biological deformation
      const f2 = 5; // secondary 5-lobe harmonic
      const membraneAmp = (1.6 + (1 - ringFraction) * 2.4) * (0.8 + smoothPulse * 0.35);

      // Pop-out opacity & line weight
      const baseAlpha = 0.4 + (1 - ringFraction) * 0.45;
      const dynamicAlpha = Math.min(1.0, baseAlpha + Math.max(0, smoothPulse * 0.15));
      const lineWidth = ringFraction < 0.3 ? 1.5 : ringFraction < 0.7 ? 1.2 : 0.9;

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Subtle bloom glow for "pop out" presence
      ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
      ctx.shadowBlur = ringFraction < 0.4 ? 10 : 6;
      ctx.strokeStyle = `rgba(255, 255, 255, ${dynamicAlpha})`;
      ctx.lineWidth = lineWidth;

      ctx.beginPath();
      for (let s = 0; s <= numSegments; s++) {
        const theta = (s / numSegments) * Math.PI * 2;

        // Silky, rolling fluid contours
        const m1 = Math.sin(theta * f1 + elapsed * 1.1 + i * 0.25);
        const m2 = Math.cos(theta * f2 - elapsed * 1.4 + i * 0.35) * 0.4;
        const radialOffset = (m1 + m2) * membraneAmp;

        const r = currentRadius + radialOffset;
        const x = cx + Math.cos(theta) * r;
        const y = cy + Math.sin(theta) * r;

        if (s === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();

      // Subtle luminous mitochondrial membrane beads along key rings
      if (i % 3 === 0 || i === 1) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.fillStyle = `rgba(255, 255, 255, ${dynamicAlpha * 0.95})`;

        const dotCount = 8 + i * 2;
        for (let d = 0; d < dotCount; d++) {
          const dotAngle = (d / dotCount) * Math.PI * 2 + elapsed * 0.08 * (i % 2 === 0 ? 1 : -1);
          const dm1 = Math.sin(dotAngle * f1 + elapsed * 1.1 + i * 0.25);
          const dm2 = Math.cos(dotAngle * f2 - elapsed * 1.4 + i * 0.35) * 0.4;
          const dr = currentRadius + (dm1 + dm2) * membraneAmp;

          const dx = cx + Math.cos(dotAngle) * dr;
          const dy = cy + Math.sin(dotAngle) * dr;

          ctx.beginPath();
          ctx.arc(dx, dy, ringFraction < 0.3 ? 1.8 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);

  window.addEventListener('beforeunload', function () {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resize);
  });
})();
