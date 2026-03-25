import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import BodyParticles from "./BodyParticles";
import { Progress } from "./ui/progress";
import { Skeleton } from "./ui/skeleton";

const skillCategories = [
  {
    category: "Frontend Technologies",
    skills: [
      { name: "HTML5 & CSS3", level: 95 },
      { name: "SCSS", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "jQuery", level: 85 },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "Next.js", level: 88 },
      { name: "Astro.js", level: 85 },
      { name: "Bootstrap", level: 90 },
      { name: "Strapi", level: 80 },
    ],
  },
  {
    category: "Marketing Cloud",
    skills: [
      { name: "Salesforce Marketing Cloud", level: 92 },
      { name: "AMPscript", level: 88 },
      { name: "Automation Studio", level: 90 },
      { name: "Journey Builder", level: 87 },
    ],
  },
  {
    category: "Core Competencies",
    skills: [
      { name: "Performance Optimization", level: 93 },
      { name: "Responsive Design", level: 95 },
      { name: "Cross-Browser Compatibility", level: 90 },
    ],
  },
];

const skeletonCards = ["s1", "s2", "s3", "s4"];
const skeletonRows = ["r1", "r2", "r3"];

export default function Skills() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  useScrollAnimation(card1Ref);
  useScrollAnimation(card2Ref);
  useScrollAnimation(card3Ref);
  useScrollAnimation(card4Ref);

  const cardRefs = [card1Ref, card2Ref, card3Ref, card4Ref];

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

      <div className="container mx-auto max-w-7xl relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center mb-16">
          Technical <span className="text-accent">Expertise</span>
        </h2>

        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded
              ? "opacity-0 pointer-events-none absolute inset-0"
              : "opacity-100"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {skeletonCards.map((sk) => (
              <div
                key={sk}
                className="p-8 rounded-2xl bg-card border border-accent/20"
              >
                <Skeleton className="h-6 w-40 mb-6" />
                <div className="space-y-6">
                  {skeletonRows.map((row) => (
                    <div key={row}>
                      <div className="flex justify-between mb-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-10" />
                      </div>
                      <Skeleton className="h-2 w-full" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real content */}
        <div
          className={`transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, idx) => (
              <div
                key={category.category}
                ref={cardRefs[idx]}
                className="scroll-animate opacity-0 translate-y-20 p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
              >
                <h3 className="text-2xl font-bold mb-6 text-accent">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground group-hover:text-accent transition-colors">
                          {skill.level}%
                        </span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
