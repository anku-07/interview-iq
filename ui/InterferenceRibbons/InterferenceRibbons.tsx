"use client";

import React, { useEffect, useRef } from "react";

export interface InterferenceRibbonsProps {
  backgroundColor?: string;
  strandCount?: number;
  speed?: number;
  pulseOnTouch?: boolean;
  zIndex?: number;
}

interface StrandPulse {
  ribbon: 0 | 1;
  strand: number;
  u: number;
  velocity: number;
  length: number;
  alpha: number;
}

const SEGMENTS = 68;

const InterferenceRibbons = ({
  backgroundColor = "#06060c",
  strandCount = 24,
  speed = 1,
  pulseOnTouch = true,
  zIndex = 0,
}: InterferenceRibbonsProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let lastFrameTime = performance.now();
    let lastTouchSpawn = 0;

    let grad0: CanvasGradient | null = null;
    let grad1: CanvasGradient | null = null;

    // Preallocated typed arrays for zero-GC per-frame wave geometry
    const xs = new Float32Array(SEGMENTS + 1);
    const centerY0 = new Float32Array(SEGMENTS + 1);
    const spread0 = new Float32Array(SEGMENTS + 1);
    const centerY1 = new Float32Array(SEGMENTS + 1);
    const spread1 = new Float32Array(SEGMENTS + 1);

    const pulses: StrandPulse[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    for (let i = 0; i < 6; i++) {
      pulses.push({
        ribbon: (i % 2) as 0 | 1,
        strand: Math.floor(Math.random() * strandCount),
        u: Math.random(),
        velocity:
          (0.18 + Math.random() * 0.14) * (Math.random() > 0.5 ? 1 : -1),
        length: 0.06 + Math.random() * 0.035,
        alpha: 0.85,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width || window.innerWidth;
      height = rect?.height || window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (let i = 0; i <= SEGMENTS; i++) {
        xs[i] = -30 + (i / SEGMENTS) * (width + 60);
      }

      grad0 = ctx.createLinearGradient(0, height, width, 0);
      grad0.addColorStop(0, "rgba(79, 70, 229, 0.24)");
      grad0.addColorStop(0.45, "rgba(124, 58, 237, 0.34)");
      grad0.addColorStop(0.8, "rgba(99, 102, 241, 0.3)");
      grad0.addColorStop(1, "rgba(167, 139, 250, 0.22)");

      grad1 = ctx.createLinearGradient(0, height, width, 0);
      grad1.addColorStop(0, "rgba(147, 51, 234, 0.22)");
      grad1.addColorStop(0.45, "rgba(217, 70, 239, 0.34)");
      grad1.addColorStop(0.8, "rgba(236, 72, 153, 0.3)");
      grad1.addColorStop(1, "rgba(244, 114, 182, 0.22)");
    };

    const computeCurves = (t: number) => {
      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        const baseDiag = height * (0.88 - u * 0.74);

        // Ribbon 0: Indigo / Violet
        centerY0[i] =
          baseDiag +
          Math.sin(u * 4.2 - t * 0.48) * (height * 0.135) +
          Math.cos(u * 2.1 + t * 0.3) * (height * 0.065);
        spread0[i] =
          Math.sin(u * 5.0 + t * 0.4) * (height * 0.125) +
          Math.cos(u * 2.4 - t * 0.25) * (height * 0.035);

        // Ribbon 1: Magenta / Pink
        centerY1[i] =
          baseDiag +
          height * 0.025 +
          Math.sin(u * 3.9 + 1.4 + t * 0.44) * (height * 0.125) +
          Math.cos(u * 2.5 - t * 0.34) * (height * 0.07);
        spread1[i] =
          Math.cos(u * 4.7 - t * 0.38 + 0.75) * (height * 0.12) +
          Math.sin(u * 2.7 + t * 0.24) * (height * 0.035);
      }
    };

    const getSampledPoint = (ribbon: 0 | 1, strandIdx: number, u: number) => {
      const clampedU = Math.min(1, Math.max(0, u));
      const fIdx = clampedU * SEGMENTS;
      const i0 = Math.min(SEGMENTS - 1, Math.floor(fIdx));
      const frac = fIdx - i0;

      const sNorm =
        strandCount > 1 ? (strandIdx / (strandCount - 1)) * 2 - 1 : 0;

      const cArr = ribbon === 0 ? centerY0 : centerY1;
      const sArr = ribbon === 0 ? spread0 : spread1;

      const x = xs[i0] + (xs[i0 + 1] - xs[i0]) * frac;
      const cy = cArr[i0] + (cArr[i0 + 1] - cArr[i0]) * frac;
      const sp = sArr[i0] + (sArr[i0 + 1] - sArr[i0]) * frac;

      return { x, y: cy + sNorm * sp };
    };

    const drawRibbon = (ribbon: 0 | 1) => {
      const cArr = ribbon === 0 ? centerY0 : centerY1;
      const sArr = ribbon === 0 ? spread0 : spread1;
      const grad = ribbon === 0 ? grad0 : grad1;
      if (!grad) return;

      ctx.strokeStyle = grad;

      for (let s = 0; s < strandCount; s++) {
        const sNorm = strandCount > 1 ? (s / (strandCount - 1)) * 2 - 1 : 0;
        const edgeFade = 1 - Math.abs(sNorm) * 0.52;

        ctx.globalAlpha = edgeFade;
        ctx.lineWidth = s % 4 === 0 ? 1.2 : 0.85;

        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const y = cArr[i] + sNorm * sArr[i];
          if (i === 0) ctx.moveTo(xs[i], y);
          else ctx.lineTo(xs[i], y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const spawnTouchPulses = (mx: number, my: number) => {
      const now = performance.now();
      if (now - lastTouchSpawn < 90) return;

      const u = Math.min(1, Math.max(0, (mx + 30) / (width + 60)));
      let bestRibbon: 0 | 1 = 0;
      let bestStrand = 0;
      let bestDist = Infinity;

      for (const r of [0, 1] as const) {
        for (let s = 0; s < strandCount; s++) {
          const pt = getSampledPoint(r, s, u);
          const dist = Math.abs(pt.y - my);
          if (dist < bestDist) {
            bestDist = dist;
            bestRibbon = r;
            bestStrand = s;
          }
        }
      }

      if (bestDist < 52) {
        lastTouchSpawn = now;
        const baseVel = 0.28 * speed;
        pulses.push(
          {
            ribbon: bestRibbon,
            strand: bestStrand,
            u,
            velocity: baseVel,
            length: 0.07,
            alpha: 1,
          },
          {
            ribbon: bestRibbon,
            strand: bestStrand,
            u,
            velocity: -baseVel,
            length: 0.07,
            alpha: 1,
          },
        );

        if (pulses.length > 26) {
          pulses.splice(0, pulses.length - 26);
        }
      }
    };

    const drawPulses = (dt: number) => {
      if (!prefersReducedMotion && pulses.length < 8 && Math.random() < 0.025) {
        const fromStart = Math.random() > 0.5;
        pulses.push({
          ribbon: (Math.random() > 0.5 ? 1 : 0) as 0 | 1,
          strand: Math.floor(Math.random() * strandCount),
          u: fromStart ? 0 : 1,
          velocity:
            (fromStart ? 1 : -1) * (0.16 + Math.random() * 0.14) * speed,
          length: 0.06 + Math.random() * 0.03,
          alpha: 0.9,
        });
      }

      const steps = 8;
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        if (!prefersReducedMotion) {
          pulse.u += pulse.velocity * dt;
          pulse.alpha -= 0.12 * dt;
        }

        if (pulse.u < -0.1 || pulse.u > 1.1 || pulse.alpha <= 0.05) {
          pulses.splice(i, 1);
          continue;
        }

        const dir = pulse.velocity >= 0 ? 1 : -1;
        const tailU = pulse.u - dir * pulse.length;
        const headPt = getSampledPoint(pulse.ribbon, pulse.strand, pulse.u);
        const tailPt = getSampledPoint(pulse.ribbon, pulse.strand, tailU);

        const glowColor =
          pulse.ribbon === 0 ? "165, 180, 252" : "244, 114, 182";

        const pulseGrad = ctx.createLinearGradient(
          tailPt.x,
          tailPt.y,
          headPt.x,
          headPt.y,
        );
        pulseGrad.addColorStop(0, `rgba(${glowColor}, 0)`);
        pulseGrad.addColorStop(0.6, `rgba(${glowColor}, ${0.55 * pulse.alpha})`);
        pulseGrad.addColorStop(1, `rgba(255, 255, 255, ${0.95 * pulse.alpha})`);

        ctx.beginPath();
        for (let k = 0; k <= steps; k++) {
          const uStep = tailU + ((pulse.u - tailU) * k) / steps;
          const pt = getSampledPoint(pulse.ribbon, pulse.strand, uStep);
          if (k === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }

        // Fast soft bloom pass (replaces expensive shadowBlur)
        ctx.strokeStyle = `rgba(${glowColor}, ${0.22 * pulse.alpha})`;
        ctx.lineWidth = 6;
        ctx.stroke();

        // Crisp bright core pass
        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (!prefersReducedMotion) {
        time += dt * 0.72 * speed;
      }

      computeCurves(time);

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";
      drawRibbon(0);
      drawRibbon(1);
      drawPulses(dt);

      if (pulseOnTouch && pointer.active && !prefersReducedMotion) {
        spawnTouchPulses(pointer.x, pointer.y);
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!pulseOnTouch) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      lastTouchSpawn = 0;
      spawnTouchPulses(x, y);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    animationFrameId = window.requestAnimationFrame(render);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [backgroundColor, pulseOnTouch, speed, strandCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex,
      }}
    />
  );
};

export default InterferenceRibbons;
