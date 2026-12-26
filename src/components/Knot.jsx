import { useEffect, useRef } from "react";

// Project a trefoil onto the canvas. Depth sorting hides the rear strands.
export default function Knot() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, 1200, 1200);
    const { sin, cos, PI, hypot } = Math;
    const path = (t) => [
      sin(t) + 2 * sin(2 * t),
      cos(t) - 2 * cos(2 * t),
      -sin(3 * t),
    ];
    const rings = [];
    for (let i = 0; i < 256; i++) {
      let t = (i * PI) / 128,
        [x, y, z] = path(t),
        q = path(t + 0.001);
      let a = q[0] - x,
        b = q[1] - y,
        c = q[2] - z,
        h = hypot(a, b),
        l = hypot(a, b, c);
      const points = [];
      for (let j = 0; j <= 80; j++) {
        const u = (PI * j) / 40,
          r = 0.71 + 0.055 * cos(3 * t);
        const X = x + r * ((-b / h) * cos(u) - ((a * c) / (h * l)) * sin(u));
        const Y = y + r * ((a / h) * cos(u) - ((b * c) / (h * l)) * sin(u));
        points.push([600 + 147 * X, 620 - 147 * Y, z + ((r * h) / l) * sin(u)]);
      }
      rings.push({ points, z, t });
    }
    ctx.translate(600, 600);
    ctx.rotate(-0.33);
    ctx.translate(-600, -600);
    for (const { points, z, t } of rings.sort((p, q) => p.z - q.z)) {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
      const hue = 189 + 28 * sin(t * 2 + 0.4) - 10 * z;
      ctx.fillStyle = "hsl(" + hue + " 70% " + (10 + 4 * z) + "% / .17)";
      ctx.fill();
      ctx.lineWidth = 1.75;
      ctx.strokeStyle =
        "hsla(" +
        hue +
        " 98% " +
        (64 + 12 * z) +
        "% / " +
        (0.66 + 0.26 * z) +
        ")";
      ctx.stroke();
      for (const [x, y, d] of points) {
        ctx.fillStyle = "hsla(" + hue + " 95% 76% / " + (0.44 + 0.28 * d) + ")";
        ctx.fillRect(x - 1, y - 1, 2.1, 2.1);
      }
    }
  }, []);
  return <canvas ref={ref} width="1200" height="1200" aria-hidden="true" />;
}
