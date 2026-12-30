import { motion } from "framer-motion";
import { Building2, Compass, GraduationCap, Mail, MapPin, User } from "lucide-react";
import { ABOUT_PILLARS, PERSONAL_INFO, PROFESSIONAL_SUMMARY } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-soft-grey/10 bg-rich-black py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging Classroom Chemistry with Practical Engineering"
          subtitle="A grounded academic foundation paired with curiosity for sustainable chemical systems, collaborative problem-solving, and early industry exposure."
          icon={<User className="h-3.5 w-3.5" />}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl border-royal-red/30 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-crimson">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Professional Summary</span>
            </div>

            <blockquote className="border-l-2 border-royal-red pl-5 text-base leading-relaxed text-pure-white sm:text-lg">
              {PROFESSIONAL_SUMMARY}
            </blockquote>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-soft-grey/15 bg-rich-black/80 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-soft-grey">
                  <GraduationCap className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>Department</span>
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-pure-white">
                  {PERSONAL_INFO.department} ({PERSONAL_INFO.academicStatus})
                </p>
              </div>

              <div className="rounded-xl border border-soft-grey/15 bg-rich-black/80 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-soft-grey">
                  <Building2 className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                  <span>College</span>
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-pure-white">
                  {PERSONAL_INFO.collegeShort}
                </p>
              </div>

              <div className="rounded-xl border border-soft-grey/15 bg-rich-black/80 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-soft-grey">
                  <MapPin className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>Hometown</span>
                </div>
                <p className="mt-1.5 font-display text-base font-semibold text-pure-white">
                  {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="rounded-xl border border-soft-grey/15 bg-rich-black/80 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-soft-grey">
                  <Mail className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                  <span>Academic Email</span>
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.collegeEmail}`}
                  className="mt-1.5 block truncate font-mono text-sm font-medium text-pure-white transition-colors hover:text-crimson"
                >
                  {PERSONAL_INFO.collegeEmail}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Engineering Focus Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover rounded-xl p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-pure-white">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-xs text-crimson">0{index + 1}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-soft-grey">{pillar.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
