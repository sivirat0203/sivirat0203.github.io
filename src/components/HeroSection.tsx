import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Atom,
  Download,
  ExternalLink,
  FlaskConical,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from "lucide-react";
import { HERO_COPY, PERSONAL_INFO, RESUME_PDF_PATH } from "../data/portfolioData";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-rich-black pt-24 pb-16 sm:pt-28"
    >
      {/* Engineering Grid + Atmospheric Radial Glows */}
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="bg-radial-crimson pointer-events-none absolute -left-32 top-10 h-[520px] w-[520px] rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-[420px] w-[420px] rounded-full bg-electric-blue/15 blur-3xl" />

      {/* Subtle animated orbital rings */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute right-[-140px] top-[12%] hidden h-[520px] w-[520px] rounded-full border border-royal-red/15 lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute right-[-90px] top-[18%] hidden h-[410px] w-[410px] rounded-full border border-dashed border-electric-blue/20 lg:block"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Hero Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-royal-red/45 bg-charcoal/90 px-4 py-1.5 shadow-crimson-glow">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-crimson" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-pure-white">
              {HERO_COPY.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-pure-white sm:text-6xl lg:text-7xl">
            {PERSONAL_INFO.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="bg-gradient-to-r from-crimson via-royal-red to-pure-white bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl">
              {PERSONAL_INFO.role}
            </span>
            <span className="h-1 w-1 rounded-full bg-electric-blue" />
            <span className="inline-flex items-center gap-1.5 text-sm text-soft-grey">
              <MapPin className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-pure-white/95 sm:text-xl">
            {HERO_COPY.tagline}
          </p>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-soft-grey">
            {HERO_COPY.intro}
          </p>

          {/* Action CTA Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-crimson-gradient px-6 py-3.5 text-sm font-semibold text-pure-white shadow-crimson-glow transition-all duration-200 hover:-translate-y-0.5 hover:shadow-crimson-intense"
            >
              <span>View Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={RESUME_PDF_PATH}
              download="K_Siva_Ganesh_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-xl border border-royal-red/55 bg-charcoal px-6 py-3.5 text-sm font-semibold text-pure-white transition-all duration-200 hover:-translate-y-0.5 hover:border-crimson hover:bg-royal-red/15"
            >
              <Download className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-2.5 sm:ml-2">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="K. Siva Ganesh LinkedIn Profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-soft-grey/25 bg-charcoal text-pure-white transition-all duration-200 hover:-translate-y-0.5 hover:border-electric-blue hover:text-electric-blue hover:shadow-blue-glow"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="K. Siva Ganesh GitHub Profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-soft-grey/25 bg-charcoal text-pure-white transition-all duration-200 hover:-translate-y-0.5 hover:border-royal-red hover:text-crimson hover:shadow-crimson-glow"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Highlight Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-soft-grey/15 pt-6 sm:grid-cols-3">
            <div className="rounded-xl border border-soft-grey/10 bg-charcoal/60 p-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-soft-grey">Projects</p>
              <p className="mt-1 font-display text-xl font-bold text-pure-white">5 Innovations</p>
            </div>
            <div className="rounded-xl border border-soft-grey/10 bg-charcoal/60 p-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-soft-grey">Languages</p>
              <p className="mt-1 font-display text-xl font-bold text-pure-white">C · C++ · Python</p>
            </div>
            <div className="col-span-2 rounded-xl border border-soft-grey/10 bg-charcoal/60 p-3.5 sm:col-span-1">
              <p className="font-mono text-xs uppercase tracking-wider text-soft-grey">Institution</p>
              <p className="mt-1 font-display text-xl font-bold text-pure-white">KPRIET · 2026</p>
            </div>
          </div>
        </motion.div>

        {/* Right Engineering Telemetry Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl border-royal-red/35 p-6 shadow-crimson-glow">
            {/* Top accent gradient bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal-red via-crimson to-electric-blue" />

            <div className="flex items-center justify-between border-b border-soft-grey/15 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-royal-red/20 text-crimson">
                  <Atom className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-soft-grey">
                    Engineering Dossier
                  </p>
                  <p className="font-display text-sm font-semibold text-pure-white">
                    Chemical Process & Code
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-electric-blue/40 bg-deep-navy/70 px-2.5 py-1 font-mono text-[11px] text-pure-white">
                FIRST YEAR
              </span>
            </div>

            {/* Molecular Hexagon Visualization */}
            <div className="relative my-5 flex items-center justify-center rounded-xl border border-soft-grey/10 bg-rich-black/90 p-5">
              <svg
                viewBox="0 0 240 160"
                className="h-40 w-full max-w-[260px]"
                role="img"
                aria-label="Stylized molecular hexagon diagram representing chemical engineering"
              >
                <defs>
                  <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C8102E" />
                    <stop offset="100%" stopColor="#D71920" />
                  </linearGradient>
                </defs>
                {/* Connecting Bonds */}
                <line x1="120" y1="24" x2="120" y2="8" stroke="#A1A1AA" strokeOpacity="0.55" strokeWidth="1.5" />
                <line x1="168" y1="52" x2="196" y2="38" stroke="#1D4ED8" strokeOpacity="0.8" strokeWidth="1.5" />
                <line x1="168" y1="108" x2="196" y2="122" stroke="#C8102E" strokeOpacity="0.8" strokeWidth="1.5" />
                <line x1="72" y1="52" x2="44" y2="38" stroke="#C8102E" strokeOpacity="0.8" strokeWidth="1.5" />
                <line x1="72" y1="108" x2="44" y2="122" stroke="#1D4ED8" strokeOpacity="0.8" strokeWidth="1.5" />
                {/* Outer Ring */}
                <polygon
                  points="120,24 168,52 168,108 120,136 72,108 72,52"
                  fill="#14213D"
                  fillOpacity="0.28"
                  stroke="url(#hexGrad)"
                  strokeWidth="2.5"
                />
                {/* Inner Ring */}
                <polygon
                  points="120,42 152,61 152,99 120,118 88,99 88,61"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.35"
                  strokeDasharray="5 4"
                  strokeWidth="1.25"
                />
                {/* Nodes */}
                <circle cx="120" cy="24" r="4.5" fill="#D71920" />
                <circle cx="168" cy="52" r="4.5" fill="#1D4ED8" />
                <circle cx="168" cy="108" r="4.5" fill="#FFFFFF" />
                <circle cx="120" cy="136" r="4.5" fill="#C8102E" />
                <circle cx="72" cy="108" r="4.5" fill="#1D4ED8" />
                <circle cx="72" cy="52" r="4.5" fill="#FFFFFF" />
                <text
                  x="120"
                  y="84"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  KSG
                </text>
              </svg>
            </div>

            {/* Verified Identity Matrix */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 rounded-xl border border-soft-grey/10 bg-rich-black/70 p-3">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                <div>
                  <p className="font-medium text-pure-white">Academic Discipline</p>
                  <p className="text-xs text-soft-grey">{PERSONAL_INFO.college}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-soft-grey/10 bg-rich-black/70 p-3">
                <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-pure-white">Primary Focus Areas</p>
                  <p className="text-xs text-soft-grey">
                    Biodiesel Process · Urban Drainage · Green Formulations · C / C++ / Python
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-soft-grey/15 pt-4 text-xs">
              <span className="font-mono text-soft-grey">github.com/{PERSONAL_INFO.githubUsername}</span>
              <a
                href="#github"
                className="inline-flex items-center gap-1 font-semibold text-pure-white transition-colors hover:text-crimson"
              >
                <span>Live Repos</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
