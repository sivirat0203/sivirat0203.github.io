import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, FlaskConical, Sparkles } from "lucide-react";
import { useState } from "react";
import { PROJECTS } from "../data/portfolioData";
import { ProjectVisual } from "./ProjectVisual";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "waste-to-wealth": true,
  });

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="relative border-t border-soft-grey/10 bg-charcoal/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects & Innovation"
          title="Engineering Concepts & Laboratory Initiatives"
          subtitle="Five hands-on initiatives spanning biodiesel synthesis, national hackathon collaboration, automated flood monitoring, smart rainwater harvesting, and cleaner chemical formulations."
          icon={<FlaskConical className="h-3.5 w-3.5" />}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isFeatured = index === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl ${
                  isFeatured ? "border-royal-red/45 md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                {/* Project Schematic Visual */}
                <div className="relative h-44 w-full overflow-hidden border-b border-soft-grey/15 bg-rich-black">
                  <ProjectVisual kind={project.visualKind} />
                  <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-soft-grey/25 bg-rich-black/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-pure-white">
                      0{index + 1}
                    </span>
                    {project.badge && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-royal-red/60 bg-royal-red/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-pure-white shadow-crimson-glow">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {project.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-electric-blue">
                    {project.category}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold text-pure-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-soft-grey sm:text-base">
                    {project.summary}
                  </p>

                  {/* Expandable Details */}
                  <div className="mt-5 flex-1">
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`project-details-${project.id}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-soft-grey/20 bg-rich-black px-3.5 py-2 text-xs font-semibold text-pure-white transition-colors hover:border-royal-red hover:text-crimson"
                    >
                      <span>{isExpanded ? "Hide Project Details" : "Explore Project Details"}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-crimson" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`project-details-${project.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-2.5 border-t border-soft-grey/15 pt-4">
                            {project.approachHighlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-soft-grey sm:text-sm"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
