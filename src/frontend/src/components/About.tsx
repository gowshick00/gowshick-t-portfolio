import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import BodyParticles from "./BodyParticles";
import { Skeleton } from "./ui/skeleton";

export default function About() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(contentRef);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4 relative overflow-hidden"
    >
      <BodyParticles />

      <div className="absolute inset-0 opacity-5">
        <img
          src="/assets/generated/section-pattern.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded
              ? "opacity-0 pointer-events-none absolute inset-0"
              : "opacity-100"
          }`}
        >
          <div className="space-y-4">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>

        {/* Real content */}
        <div
          className={`transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            ref={contentRef}
            className="space-y-6 scroll-animate opacity-0 translate-y-20"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              About <span className="text-accent">Me</span>
            </h2>

            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Front-End Developer with{" "}
                <span className="text-accent font-semibold">
                  4 years of experience
                </span>{" "}
                building high-performance, responsive, and interactive web
                applications.
              </p>

              <p>
                Specialized in{" "}
                <span className="text-foreground font-medium">
                  HTML5, CSS3, SCSS, JavaScript, Next.js, Astro.js
                </span>
                , and
                <span className="text-foreground font-medium">
                  {" "}
                  Salesforce Marketing Cloud (SFMC)
                </span>
                .
              </p>

              <p>
                Expert in building responsive email templates, CloudPages,
                automation journeys, and high-converting landing pages.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm">Melur, Madurai, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
