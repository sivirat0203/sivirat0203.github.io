import { motion } from "framer-motion";
import { Calendar, GraduationCap, School } from "lucide-react";
import { EDUCATION_RECORDS } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-soft-grey/10 bg-charcoal/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline & Milestones"
          subtitle="Consistent academic progression across secondary and higher secondary schooling leading into undergraduate Chemical Engineering."
          icon={<GraduationCap className="h-3.5 w-3.5" />}
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-crimson via-royal-red/60 to-electric-blue/50 sm:left-4"
          />

          <div className="space-y-6">
            {EDUCATION_RECORDS.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[30px] ${
                    edu.isCurrent
                      ? "border-crimson bg-royal-red shadow-crimson-glow"
                      : "border-electric-blue bg-rich-black"
                  }`}
                >
                  {edu.isCurrent && (
                    <span className="h-2 w-2 animate-ping rounded-full bg-pure-white opacity-80" />
                  )}
                </div>

                <div
                  className={`glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 ${
                    edu.isCurrent ? "border-royal-red/45" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs uppercase tracking-wider text-soft-grey">
                          {edu.status}
                        </span>
                        {edu.isCurrent && (
                          <span className="rounded-full border border-royal-red/50 bg-royal-red/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-pure-white">
                            Active
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-pure-white sm:text-2xl">
                        {edu.degree}
                      </h3>

                      <p className="mt-1.5 flex items-center gap-2 text-sm text-soft-grey sm:text-base">
                        <School className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                        <span>{edu.institution}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-soft-grey/20 bg-rich-black px-3 py-1.5 font-mono text-xs text-pure-white">
                        <Calendar className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
                        {edu.period}
                      </span>

                      <span
                        className={`rounded-lg px-3.5 py-1.5 font-display text-sm font-bold ${
                          edu.isCurrent
                            ? "border border-royal-red/50 bg-royal-red/20 text-pure-white"
                            : "border border-electric-blue/40 bg-deep-navy/70 text-pure-white"
                        }`}
                      >
                        {edu.highlight}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
