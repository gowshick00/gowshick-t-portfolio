import { useEffect, useRef, useState } from "react";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import BodyParticles from "./BodyParticles";
import { Skeleton } from "./ui/skeleton";

const achievements = [
  { value: 35, suffix: "%", label: "Mobile Engagement Boost" },
  { value: 40, suffix: "%", label: "Load Time Reduction" },
  { value: 15, suffix: "+", label: "Landing Pages (95+ Score)" },
  { value: 60, suffix: "%", label: "Automation Efficiency" },
];

const skeletonAchievements = ["a", "b", "c", "d"];

function AchievementCard({
  value,
  suffix,
  label,
}: { value: number; suffix: string; label: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { count, startCounting } = useCountUp(value, 2000);

  useScrollAnimation(cardRef, startCounting);

  return (
    <div
      ref={cardRef}
      className="scroll-animate opacity-0 scale-90 p-8 rounded-2xl bg-card border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 text-center"
    >
      <div className="text-5xl md:text-6xl font-bold text-accent mb-4">
        {Math.round(count)}
        <span className="text-4xl">{suffix}</span>
      </div>
      <p className="text-muted-foreground text-lg">{label}</p>
    </div>
  );
}

export default function Achievements() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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
          Key <span className="text-accent">Achievements</span>
        </h2>

        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded
              ? "opacity-0 pointer-events-none absolute inset-0"
              : "opacity-100"
          }`}
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skeletonAchievements.map((sk) => (
              <div
                key={sk}
                className="p-8 rounded-2xl bg-card border border-accent/20 text-center"
              >
                <Skeleton className="h-14 w-24 mx-auto mb-4" />
                <Skeleton className="h-4 w-32 mx-auto" />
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.label} {...achievement} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
