import React, { useEffect, useRef } from "react";

interface ParticleNetworkBackgroundProps {
  className?: string;
  opacity?: number;
}

export const ParticleNetworkBackground = ({ className = "", opacity = 0.4 }: ParticleNetworkBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      size: number;
    }> = [];
    const mouse = { x: null as number | null, y: null as number | null, radius: 200 };

    function init() {
      particles = [];
      const numberOfParticles = (canvas!.height * canvas!.width) / 12000;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * (canvas!.width - size * 4) + size * 2;
        const y = Math.random() * (canvas!.height - size * 4) + size * 2;
        const directionX = (Math.random() * 0.4) - 0.2;
        const directionY = (Math.random() * 0.4) - 0.2;
        particles.push({ x, y, directionX, directionY, size });
      }
    }

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (!container) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      init();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = dx * dx + dy * dy;

          if (distance < (canvas!.width / 7) * (canvas!.height / 7)) {
            const opacityValue = 1 - distance / 20000;

            if (mouse.x !== null && mouse.y !== null) {
              const dxm = particles[a].x - mouse.x;
              const dym = particles[a].y - mouse.y;
              const distMouse = Math.sqrt(dxm * dxm + dym * dym);
              if (distMouse < mouse.radius) {
                ctx!.strokeStyle = `rgba(255, 255, 255, ${opacityValue})`;
              } else {
                ctx!.strokeStyle = `rgba(200, 150, 255, ${opacityValue})`;
              }
            } else {
              ctx!.strokeStyle = `rgba(200, 150, 255, ${opacityValue})`;
            }

            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(particles[a].x, particles[a].y);
            ctx!.lineTo(particles[b].x, particles[b].y);
            ctx!.stroke();
          }
        }
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      for (const p of particles) {
        if (p.x > canvas!.width || p.x < 0) p.directionX = -p.directionX;
        if (p.y > canvas!.height || p.y < 0) p.directionY = -p.directionY;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius + p.size) {
            const force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force * 5;
            p.y -= (dy / dist) * force * 5;
          }
        }

        p.x += p.directionX;
        p.y += p.directionY;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(191, 128, 255, 0.8)";
        ctx!.fill();
      }

      connect();
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top + window.scrollY;
    };

    const handleMouseOut = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseOut);
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity }}
    />
  );
};
