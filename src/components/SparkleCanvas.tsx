"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaSpeed: number;
  phase: number;
  kind: "orb" | "star";
  tint: string;
}

export function SparkleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const tints = [
      "rgba(255, 253, 246, 0.9)",
      "rgba(229, 232, 206, 0.85)",
      "rgba(120, 149, 117, 0.55)",
      "rgba(245, 241, 230, 0.85)",
    ];

    const count = width < 768 ? 28 : 52;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.12 - Math.random() * 0.24,
      radius: idx % 3 === 0 ? 3.2 + Math.random() * 4.5 : 1.4 + Math.random() * 2.2,
      alpha: 0.2 + Math.random() * 0.65,
      alphaSpeed: 0.01 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      kind: idx % 3 === 0 ? "orb" : "star",
      tint: tints[idx % tints.length],
    }));

    const drawFourPointStar = (
      x: number,
      y: number,
      r: number,
      opacity: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      const spikes = 4;
      const outer = r * 2.2;
      const inner = r * 0.42;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / spikes;
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.alphaSpeed;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const twinkle = Math.max(0.08, 0.45 + Math.sin(p.phase) * 0.45);
        if (p.kind === "orb") {
          ctx.save();
          ctx.globalAlpha = twinkle * 0.38;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.6);
          grad.addColorStop(0, "rgba(255, 253, 246, 0.95)");
          grad.addColorStop(0.45, "rgba(229, 232, 206, 0.5)");
          grad.addColorStop(1, "rgba(120, 149, 117, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawFourPointStar(p.x, p.y, p.radius, twinkle * 0.85, p.tint);
        }
      }
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}
