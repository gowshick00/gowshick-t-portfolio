import { useEffect, useRef } from "react";

export default function Hero() {
  const logoRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = [logoRef.current, titleRef.current, experienceRef.current];

    elements.forEach((el, index) => {
      if (el) {
        setTimeout(() => {
          el.classList.add("animate-in");
        }, index * 300);
      }
    });
  }, []);

  return (
    <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
      <div className="text-center max-w-7xl mx-auto">
        <h1
          ref={logoRef}
          className="hero-logo font-mono text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-bold tracking-tight mb-8 opacity-0 translate-y-20 text-white"
          style={{
            textShadow: "0 0 100px rgba(255,255,255,0.15)",
          }}
        >
          Gowshick.&nbsp;T
        </h1>

        <p
          ref={titleRef}
          className="hero-subtitle text-xl sm:text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light tracking-[0.2em] uppercase mb-12 opacity-0 translate-y-12"
        >
          Front-End Developer
        </p>

        <div
          ref={experienceRef}
          className="hero-badge inline-flex items-center gap-3 px-10 py-5 rounded-full bg-accent/5 border border-accent/30 backdrop-blur-md opacity-0 scale-90"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shadow-glow-sm" />
          <span className="text-lg md:text-xl font-medium text-foreground tracking-wide">
            4 Years Experience
          </span>
        </div>
      </div>
    </div>
  );
}
