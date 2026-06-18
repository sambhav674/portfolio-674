"use client";

import { useEffect, useRef } from "react";

type CursorDot = { angle: number; radius: number; x: number; y: number; vx: number; vy: number; size: number };

export function CustomCursorParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let width = innerWidth;
    let height = innerHeight;
    const cursor = { x: -200, y: -200, tx: -200, ty: -200 };
    const dots: CursorDot[] = Array.from({ length: 34 }, (_, index) => ({
      angle: (index / 34) * Math.PI * 2 + Math.random() * 0.35,
      radius: 22 + Math.random() * 54,
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      size: 0.6 + Math.random() * 1.25,
    }));

    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const move = (event: PointerEvent) => { cursor.tx = event.clientX; cursor.ty = event.clientY; };
    const leave = () => { cursor.tx = -200; cursor.ty = -200; };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      cursor.x += (cursor.tx - cursor.x) * 0.28;
      cursor.y += (cursor.ty - cursor.y) * 0.28;
      dots.forEach((dot, index) => {
        dot.angle += 0.0015 * (index % 2 ? 1 : -1);
        const targetX = cursor.x + Math.cos(dot.angle) * dot.radius;
        const targetY = cursor.y + Math.sin(dot.angle) * dot.radius * 0.65;
        const centerDistance = Math.hypot(dot.x - cursor.tx, dot.y - cursor.ty);
        if (centerDistance < 44) {
          const repel = (44 - centerDistance) * 0.045;
          dot.vx += ((dot.x - cursor.tx) / (centerDistance || 1)) * repel;
          dot.vy += ((dot.y - cursor.ty) / (centerDistance || 1)) * repel;
        }
        dot.vx += (targetX - dot.x) * 0.025;
        dot.vy += (targetY - dot.y) * 0.025;
        dot.vx *= 0.86;
        dot.vy *= 0.86;
        dot.x += dot.vx;
        dot.y += dot.vy;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(183,255,60,${0.28 + (index % 5) * 0.08})`;
        context.fill();
      });
      context.beginPath(); context.arc(cursor.tx, cursor.ty, 3.4, 0, Math.PI * 2); context.fillStyle = "#d5ff8e"; context.fill();
      context.beginPath(); context.arc(cursor.x, cursor.y, 17, 0, Math.PI * 2); context.strokeStyle = "rgba(183,255,60,.5)"; context.lineWidth = 1; context.stroke();
      frame = requestAnimationFrame(draw);
    };
    resize(); addEventListener("resize", resize, { passive: true }); addEventListener("pointermove", move, { passive: true }); addEventListener("pointerleave", leave); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); removeEventListener("pointermove", move); removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" />;
}
