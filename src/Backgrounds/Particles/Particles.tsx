import React, { useEffect, useRef } from "react";
import "./Particles.css";

interface ParticlesProps {
  particleCount?: number;
  particleSpread?: number;
  speed?: number;
  particleColors?: string[];
  moveParticlesOnHover?: boolean;
  particleHoverFactor?: number;
  alphaParticles?: boolean;
  particleBaseSize?: number;
  sizeRandomness?: number;
  cameraDistance?: number;
  disableRotation?: boolean;
  className?: string;
}

const Particles: React.FC<ParticlesProps> = ({
  particleCount = 180,
  speed = 0.01,
  particleColors = ["#ffffff", "#00e5ff", "#40ffaa"],
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Use alpha: true for transparent background
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    setSize();
    window.addEventListener("resize", setSize);

    // --- Background Stars ---
    const stars: any[] = [];
    for (let i = 0; i < particleCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * speed * 30,
        dy: (Math.random() - 0.5) * speed * 30,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 0.01 : -0.01,
      });
    }

    // --- Comet Trail Particles ---
    const trailParticles: any[] = [];
    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Spawn trail particles ("Estrella fugaz")
      for (let i = 0; i < 3; i++) {
        trailParticles.push({
          x: mouse.x + (Math.random() - 0.5) * 15,
          y: mouse.y + (Math.random() - 0.5) * 15,
          r: Math.random() * 2.5 + 1.0,
          dx: (Math.random() - 0.5) * 1.5,
          dy: (Math.random() - 0.5) * 1.5 + 1, // falls slightly downwards
          alpha: 1,
          color: particleColors[Math.floor(Math.random() * particleColors.length)]
        });
      }
    };

    // Attach to window so it tracks even if the canvas wrapper has pointer-events-none
    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw & Update Background Stars
      ctx.fillStyle = "#ffffff";
      stars.forEach((star) => {
        star.x += star.dx;
        star.y += star.dy;

        // Twinkle effect
        star.alpha += star.alphaDir;
        if (star.alpha <= 0.1 || star.alpha >= 1) {
          star.alphaDir = -star.alphaDir;
        }

        // Screen Wrap
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        ctx.globalAlpha = Math.max(0.1, Math.min(1, star.alpha));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw & Update Comet Trail
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const p = trailParticles[i];
        p.x += p.dx;
        p.y += p.dy;
        p.alpha -= 0.015; // Fade out speed
        p.r *= 0.96; // Shrink speed

        if (p.alpha <= 0 || p.r <= 0.1) {
          trailParticles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        
        // Optional Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0; // Reset for next items
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", setSize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleCount, particleColors, speed]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`block w-full h-full ${className}`} 
      style={{ display: 'block' }}
    />
  );
};

export default Particles;
