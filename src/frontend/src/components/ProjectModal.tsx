import { CheckCircle2, Clock, TrendingUp, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

export interface ProjectDetail {
  title: string;
  role: string;
  duration: string;
  tech: string[];
  overview: string;
  features: string[];
  outcome: string;
}

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            data-ocid="project_modal.close_button"
          />

          {/* Modal Panel */}
          <motion.div
            className="relative z-10 w-full sm:max-w-3xl max-h-[92dvh] sm:max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-card border border-accent/30 shadow-2xl shadow-accent/10"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            data-ocid="project_modal.modal"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 pt-6 pb-4 bg-card border-b border-accent/10">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-3 mt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-accent/15 text-accent border border-accent/30">
                    <User className="w-3 h-3" />
                    {project.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                    <Clock className="w-3 h-3" />
                    {project.duration}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 p-2 rounded-xl bg-muted hover:bg-accent/20 text-muted-foreground hover:text-accent transition-colors"
                data-ocid="project_modal.close_button"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-8">
              {/* Overview */}
              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-3">
                  Overview
                </h3>
                <p className="text-foreground/90 leading-relaxed text-base">
                  {project.overview}
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground/85 text-sm leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-3">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/25 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcome */}
              <div className="rounded-2xl bg-accent/8 border border-accent/25 p-5 flex gap-4 items-start">
                <TrendingUp className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold text-accent mb-1">
                    Outcome
                  </p>
                  <p className="text-foreground/90 text-sm leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
