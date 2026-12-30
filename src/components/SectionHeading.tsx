import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export function SectionHeading({ eyebrow, title, subtitle, icon }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-royal-red/35 bg-charcoal px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-pure-white">
        {icon && <span className="text-crimson">{icon}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-pure-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-soft-grey">{subtitle}</p>}
      <div className="mt-4 flex items-center gap-2">
        <span className="h-[2px] w-14 rounded-full bg-crimson-gradient" />
        <span className="h-[2px] w-5 rounded-full bg-electric-blue" />
      </div>
    </motion.div>
  );
}
