import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "../data/portfolioData";

export function Footer() {
  return (
    <footer className="border-t border-soft-grey/15 bg-rich-black py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-royal-red/50 bg-charcoal font-display text-xs font-bold text-pure-white">
                {PERSONAL_INFO.initials}
              </div>
              <div>
                <p className="font-display text-base font-bold text-pure-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-soft-grey">
                  {PERSONAL_INFO.department} · {PERSONAL_INFO.collegeShort}
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-soft-grey transition-colors hover:text-pure-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.personalEmail}`}
              aria-label="Email K. Siva Ganesh"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-soft-grey/20 bg-charcoal text-soft-grey transition-colors hover:border-royal-red hover:text-pure-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-soft-grey/20 bg-charcoal text-soft-grey transition-colors hover:border-electric-blue hover:text-pure-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-soft-grey/20 bg-charcoal text-soft-grey transition-colors hover:border-royal-red hover:text-pure-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-royal-red/40 bg-royal-red/15 px-3 text-xs font-semibold text-pure-white transition-colors hover:bg-royal-red"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-soft-grey/10 pt-6 text-xs text-soft-grey sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-soft-grey">
            Nagapattinam &amp; Coimbatore, Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
