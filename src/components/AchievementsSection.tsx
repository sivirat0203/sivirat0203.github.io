import { motion } from "framer-motion";
import { Medal, Presentation, Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

function getAchievementIcon(id: string) {
  switch (id) {
    case "waste-to-wealth-presenter":
      return <Presentation className="h-6 w-6" aria-hidden="true" />;
    case "volleyball-winner":
      return <Trophy className="h-6 w-6" aria-hidden="true" />;
    default:
      return <Medal className="h-6 w-6" aria-hidden="true" />;
  }
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative border-t border-soft-grey/10 bg-rich-black py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Activities"
          title="Recognition, Athletics & Competitive Spirit"
          subtitle="Selected technical project presentation alongside competitive track athletics and team sports championships."
          icon={<Trophy className="h-3.5 w-3.5" />}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const isRed = item.accent === "red";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 ${
                    isRed ? "bg-crimson-gradient" : "bg-electric-blue"
                  }`}
                />

                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                      isRed
                        ? "border-royal-red/45 bg-royal-red/20 text-crimson"
                        : "border-electric-blue/45 bg-deep-navy/80 text-electric-blue"
                    }`}
                  >
                    {getAchievementIcon(item.id)}
                  </div>
                  <span className="rounded-md border border-soft-grey/20 bg-rich-black px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-soft-grey">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-pure-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-soft-grey">{item.detail}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
