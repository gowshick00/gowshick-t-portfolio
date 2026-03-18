import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { Skeleton } from "./ui/skeleton";

export default function Footer() {
  const [loaded, setLoaded] = useState(false);
  const currentYear = new Date().getFullYear();
  const appIdentifier =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "gowshick-portfolio";

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="py-12 px-4 border-t border-accent/20 bg-card/30">
      <div className="container mx-auto max-w-7xl">
        {/* Skeleton */}
        <div
          className={`transition-opacity duration-500 ${
            loaded ? "opacity-0 pointer-events-none absolute" : "opacity-100"
          }`}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                <Skeleton className="h-6 w-32 mb-4" />
                <Skeleton className="h-4 w-48" />
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-accent/20 flex justify-between">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>

        {/* Real content */}
        <div
          className={`transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">GOWSHICK T</h3>
              <p className="text-muted-foreground">
                Front-End Developer crafting exceptional digital experiences.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a
                  href="#about"
                  className="block text-muted-foreground hover:text-accent transition-colors"
                >
                  About
                </a>
                <a
                  href="#projects"
                  className="block text-muted-foreground hover:text-accent transition-colors"
                >
                  Projects
                </a>
                <a
                  href="#contact"
                  className="block text-muted-foreground hover:text-accent transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
                >
                  <SiGithub className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
                >
                  <SiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
                >
                  <SiX className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-accent/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} GOWSHICK T. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Built with <Heart className="w-4 h-4 text-accent fill-accent" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
