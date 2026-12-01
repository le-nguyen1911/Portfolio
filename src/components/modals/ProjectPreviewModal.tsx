import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { ProjectItem } from "../../types/portfolio";

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({
  project,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[#D7E2EA]/40 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
              <span>Project {project.number}</span>
              <span>•</span>
              <span>{project.category}</span>
            </div>

            <h3 className="hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
              {project.title}
            </h3>

            {/* Project Description & Highlights */}
            <div className="mt-4 mb-6 space-y-3">
              <div>
                <h4 className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-1.5">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-[#D7E2EA]/85 font-light leading-relaxed max-w-2xl">
                  {project.summary}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D7E2EA]/75 font-light leading-relaxed"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D7E2EA]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Tech Stack */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="mb-6">
                <h4 className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 font-semibold mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D7E2EA]/25 bg-[#D7E2EA]/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#D7E2EA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <img
                src={project.col2Tall}
                alt={project.title}
                className="w-full h-56 sm:h-64 object-cover rounded-3xl"
              />
              <div className="flex flex-col gap-4">
                <img
                  src={project.col1Top}
                  alt={project.title}
                  className="w-full h-26 sm:h-[120px] object-cover rounded-3xl"
                />
                <img
                  src={project.col1Bottom}
                  alt={project.title}
                  className="w-full h-26 sm:h-[120px] object-cover rounded-3xl"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/60 px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] hover:border-[#D7E2EA] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repo
                </a>
              )}
              {project.githubFeUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/60 px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] hover:border-[#D7E2EA] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repo FE
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
              >
                Visit Live Case Study
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
