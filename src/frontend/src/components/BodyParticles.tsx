import { useEffect, useState } from "react";

interface Particle {
  id: number;
  size: number;
  left: number;
  delay: number;
  duration: number;
  animation: string;
}

export default function BodyParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles based on viewport width
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 15 : 30;

    const animations = [
      "float-up",
      "float-diagonal-left",
      "float-diagonal-right",
      "drift-left",
      "drift-right",
    ];

    const generatedParticles: Particle[] = Array.from(
      { length: particleCount },
      (_, i) => ({
        id: i,
        size: Math.random() * 4 + 8, // 8-12px
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: Math.random() * 15 + 15, // 15-30s
        animation: animations[Math.floor(Math.random() * animations.length)],
      }),
    );

    setParticles(generatedParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="body-particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            animationName: particle.animation,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
