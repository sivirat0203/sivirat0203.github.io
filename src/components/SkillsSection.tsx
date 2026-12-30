import { motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  Cpu,
  FileSpreadsheet,
  FileText,
  Layers,
  Lightbulb,
  Presentation,
  Clock,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { SKILL_GROUPS, SKILLS, type SkillItem } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

type FilterValue = "all" | SkillItem["group"];

function getSkillIcon(name: string): ReactNode {
  switch (name) {
    case "C":
    case "C++":
    case "Python":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "MS Word":
      return <FileText className="h-5 w-5" aria-hidden="true" />;
    case "PowerPoint":
      return <Presentation className="h-5 w-5" aria-hidden="true" />;
    case "Excel":
      return <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />;
    case "Communication":
      return <MessageSquare className="h-5 w-5" aria-hidden="true" />;
    case "Teamwork":
      return <Users className="h-5 w-5" aria-hidden="true" />;
    case "Leadership":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "Time Management":
      return <Clock className="h-5 w-5" aria-hidden="true" />;
    case "Problem-Solving":
      return <Lightbulb className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Briefcase className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<FilterValue>("all");

  const visibleSkills =
    selectedGroup === "all" ? SKILLS : SKILLS.filter((skill) => skill.group === selectedGroup);

  const tabs: Array<{ id: FilterValue; label: string }> = [
    { id: "all", label: "All Skills" },
    ...SKILL_GROUPS.map((g) => ({ id: g.id as FilterValue, label: g.label })),
  ];

  return (
    <section id="skills" className="relative border-t border-soft-grey/10 bg-rich-black py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technical & Professional Skills"
            title="Tools, Languages & Engineering Strengths"
            subtitle="Programming capabilities, technical productivity tools, and interpersonal strengths built through coursework, projects, and team activities."
            icon={<Cpu className="h-3.5 w-3.5" />}
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-10 inline-flex flex-wrap gap-1.5 rounded-xl border border-soft-grey/15 bg-charcoal p-1.5"
          >
            {tabs.map((tab) => {
              const active = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? "text-pure-white" : "text-soft-grey hover:text-pure-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-crimson-gradient shadow-crimson-glow"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Overview Strip */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const count = SKILLS.filter((s) => s.group === group.id).length;
            const highlighted = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(selectedGroup === group.id ? "all" : group.id)}
                className={`glass-panel rounded-xl p-5 text-left transition-all duration-200 ${
                  highlighted
                    ? "border-royal-red shadow-crimson-glow"
                    : "hover:border-royal-red/45"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display text-base font-bold text-pure-white">
                    <Layers className="h-4 w-4 text-crimson" aria-hidden="true" />
                    {group.label}
                  </span>
                  <span className="rounded-md border border-electric-blue/35 bg-deep-navy/70 px-2 py-0.5 font-mono text-xs text-pure-white">
                    {count}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-soft-grey">{group.description}</p>
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleSkills.map((skill, idx) => {
            const isProgramming = skill.group === "programming";
            const isProductivity = skill.group === "productivity";
            const badgeText = isProgramming
              ? "Programming"
              : isProductivity
              ? "Productivity"
              : "Core Strength";

            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.32, delay: idx * 0.03 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover group rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200 ${
                      isProductivity
                        ? "border-electric-blue/40 bg-deep-navy/70 text-electric-blue group-hover:border-electric-blue group-hover:text-pure-white"
                        : "border-royal-red/40 bg-royal-red/15 text-crimson group-hover:bg-royal-red group-hover:text-pure-white"
                    }`}
                  >
                    {getSkillIcon(skill.name)}
                  </div>
                  <span className="rounded-md border border-soft-grey/15 bg-rich-black px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-soft-grey">
                    {badgeText}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-pure-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-soft-grey">{skill.context}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
