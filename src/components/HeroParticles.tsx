import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  alpha: number;
  kind: 'snow' | 'wind';
};

function createParticle(width: number, height: number): Particle {
  const kind = Math.random() > 0.72 ? 'wind' : 'snow';
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: kind === 'snow' ? 1.6 + Math.random() * 3.2 : 0.9 + Math.random() * 1.8,
    speed: kind === 'snow' ? 0.25 + Math.random() * 0.75 : 0.08 + Math.random() * 0.3,
    drift: kind === 'snow' ? -0.18 + Math.random() * 0.58 : 0.35 + Math.random() * 0.75,
    alpha: kind === 'snow' ? 0.42 + Math.random() * 0.42 : 0.18 + Math.random() * 0.28,
    kind,
  };
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;

    const desktopQuery = window.matchMedia('(min-width: 900px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktopQuery.matches || motionQuery.matches) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let context: CanvasRenderingContext2D | null = null;
    try {
      context = canvas.getContext('2d');
    } catch {
      return undefined;
    }
    if (!context) return undefined;

    let frame = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: 92 }, () => createParticle(rect.width, rect.height));
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.drift;
        particle.y += particle.speed;

        if (particle.y > height + 12 || particle.x > width + 18) {
          particle.x = Math.random() * width;
          particle.y = -12;
        }
        if (particle.x < -18) {
          particle.x = width + 12;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle =
          particle.kind === 'snow'
            ? `rgba(255, 255, 255, ${particle.alpha})`
            : `rgba(143, 175, 138, ${particle.alpha})`;
        context.fill();
      });

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    frame = window.requestAnimationFrame(draw);

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : undefined;
    resizeObserver?.observe(canvas);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
    };
  }, []);

  return <canvas className="hero-particles" aria-label="首页雪粒子动效" ref={canvasRef} />;
}
