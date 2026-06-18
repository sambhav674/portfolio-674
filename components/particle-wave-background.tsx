"use client";

import { useEffect, useRef } from "react";

export function ParticleWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    let start = performance.now();
    const pointer = { x: width * 0.5, y: height * 0.45, tx: width * 0.5, ty: height * 0.45 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.tx = event.clientX;
      pointer.ty = event.clientY;
    };

    const render = (now: number) => {
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      const mobile = coarsePointer.matches || width < 768;
      const columns = mobile ? 25 : 48;
      const rows = mobile ? 17 : 30;
      const time = reducedMotion.matches ? 0 : (now - start) * 0.00028;
      const parallaxX = (pointer.x / width - 0.5) * (mobile ? 10 : 30);
      const parallaxY = (pointer.y / height - 0.5) * (mobile ? 7 : 18);
      const darkTheme = document.documentElement.classList.contains("dark");

      for (let row = 0; row < rows; row += 1) {
        const depth = row / (rows - 1);
        const perspective = 0.47 + depth * 0.88;
        for (let column = 0; column < columns; column += 1) {
          const across = column / (columns - 1);
          const wave = Math.sin(across * 10.5 + time * 4.2) * 28 + Math.cos(depth * 7.5 - time * 3.1) * 18;
          let x = width * 0.5 + (across - 0.5) * width * 1.14 * perspective + parallaxX * (1 - depth);
          let y = height * 0.02 + depth * height * 1.02 + (across - 0.5) * height * 0.18 + wave * (0.28 + depth * 0.78) + parallaxY * (1 - depth);

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (!mobile && distance < 125) {
            const force = (1 - distance / 125) * 23;
            x += (dx / (distance || 1)) * force;
            y += (dy / (distance || 1)) * force;
          }

          const shimmer = (Math.sin(across * 18 + depth * 8 + time * 5) + 1) * 0.5;
          const opacity = 0.06 + depth * 0.25 + shimmer * 0.13;
          const radius = mobile ? 0.65 + depth * 0.65 : 0.7 + depth * 1.05;
          context.beginPath();
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fillStyle = darkTheme ? `rgba(224, 228, 235, ${opacity})` : `rgba(24, 28, 34, ${opacity * 0.68})`;
          context.fill();
        }
      }
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-80" />;
}
