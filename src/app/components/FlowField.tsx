import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  tone: number;
  speed: number;
};
const palette = ["#4338CA", "#6D28D9", "#1D4ED8", "#0F766E", "#3B82F6"];
export function FlowField({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const playback = useRef<((pause: boolean) => void) | null>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    let width = 1,
      height = 1,
      t = 1,
      frame = 0,
      last = 0,
      visible = true,
      stopped = false;
    const particles: Particle[] = [];
    function spawn(): Particle {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        age: 0,
        life: 90 + Math.random() * 330,
        tone: Math.floor(Math.random() * palette.length),
        speed: 0.48 + Math.random() * 0.86,
      };
    }
    function step(dt: number) {
      ctx!.globalAlpha = 1 - Math.pow(0.94, dt);
      ctx!.fillStyle = "#FAFAF8";
      ctx!.fillRect(0, 0, width, height);
      t += 0.008 * dt;
      const blend = 1 - Math.pow(0.85, dt);
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        if (p.age > p.life || p.x < 0 || p.x > width || p.y < 0 || p.y > height)
          p = particles[i] = spawn();
        const x = p.x / width,
          y = p.y / height;
        const u =
          Math.sin(y * 7.54 + t * 0.4) * Math.cos(x * 5.03 - t * 0.25) +
          0.3 * Math.sin(x * y * 8 + t * 0.3) +
          0.17 * Math.cos(y * 18 - t * 0.19);
        const v =
          Math.cos(x * 7.54 - t * 0.35) * Math.sin(y * 5.03 + t * 0.2) +
          0.3 * Math.cos((x + y) * 6 - t * 0.28) +
          0.16 * Math.sin(x * 17 + t * 0.21);
        p.vx += (u * p.speed * 4.9 - p.vx) * blend;
        p.vy += (v * p.speed * 4.9 - p.vy) * blend;
        ctx!.beginPath();
        ctx!.moveTo(p.x, p.y);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.age += dt;
        ctx!.lineTo(p.x, p.y);
        ctx!.strokeStyle = palette[p.tone];
        ctx!.globalAlpha =
          0.78 * Math.min(1, p.age / 16, Math.max(0, p.life - p.age) / 22);
        ctx!.lineWidth = 0.65 + p.speed * 0.58;
        ctx!.stroke();
      }
      ctx!.globalAlpha = 1;
    }
    function tick(now: number) {
      frame = 0;
      const dt = last ? Math.min((now - last) / 16.67, 2.5) : 1;
      last = now;
      step(dt);
      schedule();
    }
    function schedule() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (!stopped && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
      else last = 0;
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx!.globalCompositeOperation = "source-over";
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx!.globalAlpha = 1;
      ctx!.fillStyle = "#FAFAF8";
      ctx!.fillRect(0, 0, width, height);
      particles.length = 0;
      const count = Math.min(
        960,
        Math.max(280, Math.round((width * height) / 1100)),
      );
      for (let i = 0; i < count; i++) particles.push(spawn());
      for (let n = 0; n < 48; n++) step(1);
      last = 0;
      schedule();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(canvas);
    playback.current = (pause) => {
      stopped = pause;
      schedule();
    };
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      playback.current = null;
    };
  }, []);
  useEffect(() => playback.current?.(paused), [paused]);
  return <canvas ref={ref} className="flow-canvas" aria-hidden="true" />;
}
