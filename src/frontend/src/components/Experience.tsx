import { Briefcase, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import BodyParticles from "./BodyParticles";
import { Skeleton } from "./ui/skeleton";

const experiences = [
  {
    title: "Front-End Developer",
    company: "ADK Rage",
    period: "Apr 2022 – Dec 2025",
    type: "Full-time",
    icon: Briefcase,
    description:
      "Built high-performance web applications and marketing automation solutions using HTML5, SCSS, JavaScript, Next.js, Astro.js, and Salesforce Marketing Cloud. Delivered 15+ landing pages with 95+ PageSpeed score, improved mobile engagement by 35%, and automated SFMC journeys reducing manual work by 60%.",
    badge: null,
  },
  {
    title: "Front-End Developer",
    company: "Assembly Global",
    period: "Jan 2026 – Present",
    type: "Full-time",
    icon: Zap,
    description:
      "Continuing the same frontend and marketing automation expertise — Assembly Global has taken over from ADK Rage. Building on the same technology stack: HTML5, SCSS, JavaScript, Next.js, Astro.js, and Salesforce Marketing Cloud.",
    badge: "Assembly Global has taken over ADK Rage",
  },
];

export default function Experience() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const item1Ref = useRef<HTMLDivElement>(null);
  const item2Ref = useRef<HTMLDivElement>(null);

  useScrollAnimation(item1Ref);
  useScrollAnimation(item2Ref);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4 bg-card/30 relative overflow-hidden"
    >
      <BodyParticles />

      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center mb-16">
          Professional <span className="text-accent">Journey</span>
        </h2>

        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded
              ? "opacity-0 pointer-events-none absolute inset-0"
              : "opacity-100"
          }`}
        >
          <div className="relative">
            <div className="space-y-12">
              <div className="relative grid md:grid-cols-2 gap-8 items-center">
                <div className="md:text-right">
                  <div className="inline-block p-6 rounded-2xl bg-card border border-accent/20 w-full">
                    <Skeleton className="h-6 w-48 mb-3" />
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-40 mb-4" />
                    <Skeleton className="h-3 w-full mb-2" />
                    <Skeleton className="h-3 w-5/6" />
                  </div>
                </div>
                <div />
              </div>
              <div className="relative grid md:grid-cols-2 gap-8 items-center">
                <div />
                <div className="md:col-start-2">
                  <div className="inline-block p-6 rounded-2xl bg-card border border-accent/20 w-full">
                    <Skeleton className="h-6 w-48 mb-3" />
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-40 mb-4" />
                    <Skeleton className="h-3 w-full mb-2" />
                    <Skeleton className="h-3 w-5/6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real content */}
        <div
          className={`transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-accent/20 hidden md:block" />

            <div className="space-y-12">
              {/* Entry 1 — left */}
              <div
                ref={item1Ref}
                className="scroll-animate opacity-0 -translate-x-20 relative grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="md:text-right">
                  <div className="inline-block p-6 rounded-2xl bg-card border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
                    <div className="flex items-start gap-4 md:flex-row-reverse md:justify-end">
                      <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                        <Briefcase className="w-6 h-6 text-accent" />
                      </div>
                      <div className="md:text-right">
                        <h3 className="text-2xl font-bold mb-1">
                          {experiences[0].title}
                        </h3>
                        <p className="text-accent font-medium mb-2">
                          {experiences[0].company}
                        </p>
                        <p className="text-sm text-muted-foreground mb-3">
                          {experiences[0].period} • {experiences[0].type}
                        </p>
                        <p className="text-muted-foreground">
                          {experiences[0].description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background" />
              </div>

              {/* Entry 2 — right */}
              <div
                ref={item2Ref}
                className="scroll-animate opacity-0 translate-x-20 relative grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="md:col-start-2">
                  <div className="inline-block p-6 rounded-2xl bg-card border border-accent/40 hover:border-accent/60 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 w-full">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-accent/20 border border-accent/30">
                        <Zap className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-1">
                          {experiences[1].title}
                        </h3>
                        <p className="text-accent font-medium mb-2">
                          {experiences[1].company}
                        </p>
                        <p className="text-sm text-muted-foreground mb-3">
                          {experiences[1].period} • {experiences[1].type}
                        </p>
                        <p className="text-muted-foreground mb-4">
                          {experiences[1].description}
                        </p>
                        {experiences[1].badge && (
                          <span className="inline-block px-3 py-1 rounded-full text-xs italic font-medium bg-accent/15 text-accent border border-accent/30">
                            ⚡ {experiences[1].badge}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
