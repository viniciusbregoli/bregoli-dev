'use client';

import { useEffect, useRef } from 'react';

// Landmark centers from the gesture demo, with a radius for the point cloud at each joint.
const joints = [
  [182, 461, 36],
  [228, 448, 29], [271, 424, 19], [293, 393, 15], [295, 360, 12],
  [261, 343, 17], [284, 295, 13], [296, 267, 12], [305, 241, 10],
  [234, 329, 17], [261, 277, 14], [280, 245, 12], [296, 220, 11],
  [205, 329, 17], [202, 275, 14], [198, 240, 12], [198, 212, 10.5],
  [174, 339, 14], [173, 295, 11.5], [172, 267, 10], [173, 243, 9],
];
const bones = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];

function drawHand(ctx: CanvasRenderingContext2D, colors: CSSStyleDeclaration) {
  const green = colors.getPropertyValue('--primary');
  const accent = colors.getPropertyValue('--accent');
  const background = colors.getPropertyValue('--background');
  const foreground = colors.getPropertyValue('--foreground');

  function dot(x: number, y: number, radius: number, color: string) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  // Overlapping spheres give each finger a tapered profile. The palm has its own
  // volume so the two wrist guides don't leave ridges across it.
  const spheres = [];
  for (const [from, to] of bones) {
    if (from === 0 && to !== 1) continue;
    const [x, y, r] = joints[from];
    const [endX, endY, endR] = joints[to];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      spheres.push({ x: x + (endX - x) * t, y: y + (endY - y) * t, r: r + (endR - r) * t });
    }
  }
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    spheres.push({ x: 184 + 32 * t, y: 456 - 90 * t, r: 35 + 20 * t });
  }

  ctx.save();
  ctx.translate(300, 295);
  ctx.scale(1.86, 1.86);
  ctx.translate(-230, -344);
  const step = 1.64;
  for (let y = 197; y < 494; y += step) {
    const row = spheres.filter((s) => Math.abs(s.y - y) <= s.r + 1);
    const depth = (x: number, py: number) => {
      let z = 0;
      for (const s of row) {
        const height = s.r ** 2 - (x - s.x) ** 2 - (py - s.y) ** 2;
        if (height > 0) z = Math.max(z, Math.sqrt(height) * Math.min(1, 24 / s.r));
      }
      return z;
    };
    for (let x = 139; x < 322; x += step) {
      const z = depth(x, y);
      if (!z) continue;
      const slope = depth(x + 1, y + 1) - z;
      const light = Math.max(0.05, Math.min(1, 0.47 + 0.53 * slope + 0.15 * Math.sin(0.19 * y + 0.11 * x)));
      ctx.globalAlpha = (0.22 + 0.72 * light) * Math.min(1, (494 - y) / 39);
      dot(x + 0.18 * z, y - 0.36 * z, step * (0.16 + 0.22 * light), light > 0.8 ? accent : green);
    }
  }

  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  for (const [from, to] of bones) {
    ctx.moveTo(joints[from][0], joints[from][1]);
    ctx.lineTo(joints[to][0], joints[to][1]);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  for (const [x, y] of joints) {
    dot(x, y, 3.35, background);
    dot(x, y, 2.6, green);
    dot(x, y, 1.5, foreground);
  }
  ctx.restore();

  ctx.strokeStyle = green;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (const x of [98, 505]) {
    for (const y of [12, 566]) {
      ctx.moveTo(x + (x === 98 ? 21 : -21), y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + (y === 12 ? 21 : -21));
    }
  }
  ctx.stroke();
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let i = 1; i < 54; i++) {
    const tick = i % 5 ? 3 : 7;
    ctx.moveTo(98, 12 + i * 10.2);
    ctx.lineTo(98 + tick, 12 + i * 10.2);
    if (i < 40) {
      ctx.moveTo(98 + i * 10.2, 566);
      ctx.lineTo(98 + i * 10.2, 566 - tick);
    }
  }
  ctx.stroke();
}

export default function GestureStudy() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // The static drawing scales with CSS, including when the language changes.
    ctx.save();
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, 600, 590);
    drawHand(ctx, getComputedStyle(canvas));
    ctx.restore();
  }, []);

  return <canvas ref={ref} width={1200} height={1180} aria-hidden="true" />;
}
