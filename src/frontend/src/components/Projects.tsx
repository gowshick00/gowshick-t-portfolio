import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import BodyParticles from "./BodyParticles";
import ProjectModal, { type ProjectDetail } from "./ProjectModal";
import { Skeleton } from "./ui/skeleton";

const projects: (ProjectDetail & { description: string })[] = [
  {
    title: "E-Commerce Platform",
    description:
      "High-performance e-commerce solution with Next.js, featuring advanced filtering, cart management, and seamless checkout experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    role: "Frontend Developer",
    duration: "3 months",
    overview:
      "Built a high-performance e-commerce storefront with advanced product filtering, wishlist, cart management, and seamless Stripe checkout. Achieved 98/100 PageSpeed score.",
    features: [
      "Product catalog with filters",
      "Cart & wishlist",
      "Stripe payment integration",
      "Order tracking",
      "Mobile-first responsive design",
      "SEO optimized product pages",
    ],
    outcome: "40% increase in conversion rate, 98 PageSpeed score",
  },
  {
    title: "Marketing Automation Suite",
    description:
      "Comprehensive SFMC automation solution with custom CloudPages, Journey Builder flows, and responsive email templates.",
    tech: ["SFMC", "AMPscript", "HTML/CSS", "JavaScript"],
    role: "Marketing Developer",
    duration: "6 months",
    overview:
      "Built a comprehensive Salesforce Marketing Cloud automation solution including custom CloudPages, Journey Builder flows, triggered sends, and a responsive email template library.",
    features: [
      "Journey Builder automation flows",
      "Custom CloudPages with AMPscript",
      "Responsive email templates (50+ designs)",
      "Real-time personalization",
      "A/B testing setup",
      "Campaign performance tracking",
    ],
    outcome: "65% open rate improvement, 3x campaign efficiency",
  },
  {
    title: "Interactive Dashboard",
    description:
      "Real-time analytics dashboard with dynamic data visualization, built for performance and user experience.",
    tech: ["React", "D3.js", "Node.js", "MongoDB"],
    role: "Full-Stack Developer",
    duration: "2 months",
    overview:
      "Real-time analytics dashboard with dynamic data visualization charts, KPI tracking, and drill-down capabilities. Built for performance with lazy-loaded chart components.",
    features: [
      "Real-time data updates",
      "8 chart types (D3.js)",
      "KPI metric cards",
      "Drill-down analytics",
      "Role-based access",
      "CSV export",
    ],
    outcome: "Used by 200+ team members daily, 50% reduction in reporting time",
  },
  {
    title: "Landing Page Generator",
    description:
      "Custom landing page builder achieving 95+ PageSpeed scores with optimized assets and lazy loading.",
    tech: ["Astro.js", "SCSS", "Vanilla JS", "Netlify"],
    role: "Frontend Developer",
    duration: "1 month",
    overview:
      "Custom landing page builder achieving 95+ PageSpeed scores with optimized assets, lazy loading, and CMS integration for non-technical marketers.",
    features: [
      "Drag-and-drop sections",
      "CMS-driven content",
      "95+ PageSpeed score",
      "Auto image optimization",
      "A/B variant support",
      "One-click Netlify deploy",
    ],
    outcome: "12 landing pages launched, avg 96 PageSpeed score",
  },
  {
    title: "Portfolio Website",
    description:
      "Cinematic portfolio with GSAP animations, Three.js particles, and smooth scroll interactions.",
    tech: ["React", "Three.js", "GSAP", "Tailwind"],
    role: "Designer & Developer",
    duration: "2 months",
    overview:
      "Cinematic personal portfolio with GSAP-powered scroll animations, Three.js particle backgrounds, smooth Lenis scroll, custom cursor, and full mobile responsiveness.",
    features: [
      "GSAP ScrollTrigger animations",
      "Three.js particle system",
      "Custom animated cursor",
      "Lenis smooth scroll",
      "Skeleton loading states",
      "Web3Forms integration",
    ],
    outcome: "Deployed live, used as primary professional showcase",
  },
  {
    title: "Email Template Library",
    description:
      "Responsive email template collection for SFMC with cross-client compatibility and dynamic content blocks.",
    tech: ["HTML", "CSS", "AMPscript", "SFMC"],
    role: "Email Developer",
    duration: "4 months",
    overview:
      "A production-ready library of 50+ responsive email templates for SFMC with cross-client compatibility (Outlook, Gmail, Apple Mail), dynamic content blocks, and dark mode support.",
    features: [
      "50+ responsive templates",
      "Outlook-compatible tables",
      "Dark mode support",
      "Dynamic AMPscript blocks",
      "Pre-header optimization",
      "Litmus tested",
    ],
    outcome: "Deployed across 20+ campaigns, 35% CTR improvement",
  },
];

const skeletonProjects = ["p1", "p2", "p3", "p4", "p5", "p6"];

export default function Projects() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null,
  );

  const project1Ref = useRef<HTMLDivElement>(null);
  const project2Ref = useRef<HTMLDivElement>(null);
  const project3Ref = useRef<HTMLDivElement>(null);
  const project4Ref = useRef<HTMLDivElement>(null);
  const project5Ref = useRef<HTMLDivElement>(null);
  const project6Ref = useRef<HTMLDivElement>(null);

  useScrollAnimation(project1Ref);
  useScrollAnimation(project2Ref);
  useScrollAnimation(project3Ref);
  useScrollAnimation(project4Ref);
  useScrollAnimation(project5Ref);
  useScrollAnimation(project6Ref);

  const projectRefs = [
    project1Ref,
    project2Ref,
    project3Ref,
    project4Ref,
    project5Ref,
    project6Ref,
  ];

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

      <div className="container mx-auto max-w-7xl relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center mb-16">
          Featured <span className="text-accent">Projects</span>
        </h2>

        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded
              ? "opacity-0 pointer-events-none absolute inset-0"
              : "opacity-100"
          }`}
        >
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {skeletonProjects.map((sk) => (
              <div
                key={sk}
                className="p-6 rounded-2xl bg-card border border-accent/20 space-y-4"
              >
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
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
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={project.title}
                ref={projectRefs[idx]}
                className="scroll-animate opacity-0 translate-y-20 group relative p-6 rounded-2xl bg-card border border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-2 text-sm text-accent hover:underline"
                      data-ocid={`projects.item.${idx + 1}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Project Details
                    </button>
                  </div>
                </div>

                <div
                  className={`absolute inset-0 rounded-2xl bg-accent/5 transition-opacity duration-300 pointer-events-none ${
                    hoveredIndex === idx ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
