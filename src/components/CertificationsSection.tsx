import { motion } from "framer-motion";
import { Award, Calendar, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { CERTIFICATIONS, type CertificationItem } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

type CertCategory = "All" | CertificationItem["category"];

const CATEGORIES: CertCategory[] = [
  "All",
  "AI & Data",
  "Safety & Certification",
  "Workshop",
  "Campus & Arts",
];

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CertCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="certifications"
      className="relative border-t border-soft-grey/10 bg-charcoal/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Courses & Workshops"
            title="Certifications & Campus Participation"
            subtitle="Verified courses, workshops, life-saving training, and co-curricular participation completed during 2026."
            icon={<Award className="h-3.5 w-3.5" />}
          />

          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="mb-10 inline-flex flex-wrap gap-1.5 rounded-xl border border-soft-grey/15 bg-rich-black p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "text-pure-white" : "text-soft-grey hover:text-pure-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cert-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-crimson-gradient shadow-crimson-glow"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-royal-red via-electric-blue/60 to-soft-grey/25 sm:left-4"
          />

          <div className="space-y-5">
            {filtered.map((item, idx) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 h-4 w-4 rounded-full border-2 border-crimson bg-rich-black sm:-left-[30px]"
                />

                <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-electric-blue/40 bg-deep-navy/70 px-2.5 py-0.5 font-mono text-[11px] text-pure-white">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-mono text-soft-grey">
                          <CheckCircle2 className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                          Verified Record
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold text-pure-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-pure-white/85">{item.issuer}</p>
                      <p className="mt-2 text-sm leading-relaxed text-soft-grey">{item.detail}</p>
                    </div>

                    <div className="shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-royal-red/40 bg-rich-black px-3 py-1.5 font-mono text-xs text-pure-white">
                        <Calendar className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                        {item.date}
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
