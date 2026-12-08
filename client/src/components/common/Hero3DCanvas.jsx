import { useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";

const PALETTES = {
  "corporate-navy": {
    nodes: ["#1d4ed8", "#0a1f44", "#f97316"],
    line: "29, 78, 216",
    lineAlpha: 0.16,
    nodeAlphaMin: 0.25
  },
  "navy-command": {
    nodes: ["#38bdf8", "#2563eb", "#fb923c"],
    line: "56, 189, 248",
    lineAlpha: 0.22,
    nodeAlphaMin: 0.2
  },
  "pearl-teal": {
    nodes: ["#0f766e", "#0284c7", "#1d4ed8"],
    line: "15, 118, 110",
    lineAlpha: 0.18,
    nodeAlphaMin: 0.28
  },
  "carbon-emerald": {
    nodes: ["#34d399", "#2dd4bf", "#38bdf8"],
    line: "16, 185, 129",
    lineAlpha: 0.24,
    nodeAlphaMin: 0.2
  },
  "obsidian-gold": {
    nodes: ["#fbbf24", "#f59e0b", "#fb923c"],
    line: "245, 158, 11",
    lineAlpha: 0.22,
    nodeAlphaMin: 0.2
  }
};

/**
 * Interactive 60fps 3D Fibonacci Particle Sphere & Constellation Network
 * synchronized live with the selected Orbitex enterprise color theme.
 */
export function Hero3DCanvas() {
  const { themePreset } = useApp();
  const canvasRef = useRef(null);
  const paletteRef = useRef(PALETTES[themePreset] || PALETTES["corporate-navy"]);

  useEffect(() => {
    paletteRef.current = PALETTES[themePreset] || PALETTES["corporate-navy"];
  }, [themePreset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;

    const POINTS = 115;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < POINTS; i++) {
      const y = 1 - (i / (POINTS - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        colorIdx: i % 3
      });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.65;
      mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.65;
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let angleY = 0;
    let angleX = 0.25;

    function render() {
      const pal = paletteRef.current;
      ctx.clearRect(0, 0, width, height);

      angleY += 0.0036 + mouseX * 0.0065;
      angleX += (0.25 + mouseY * 0.5 - angleX) * 0.045;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const cx = width * 0.74;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.35;

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * scale * perspective,
          sy: cy + y2 * scale * perspective,
          z: z2,
          scale: perspective,
          hue: pal.nodes[p.colorIdx]
        };
      });

      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.25) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < -0.25) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = dx * dx + dy * dy;
          if (dist < 4400) {
            const alpha = Math.max(0, (1 - dist / 4400) * pal.lineAlpha);
            ctx.strokeStyle = `rgba(${pal.line}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const alpha = Math.max(pal.nodeAlphaMin, Math.min(0.95, (p.z + 1.1) / 2));
        const r = Math.max(1.6, p.scale * 2.4);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}
