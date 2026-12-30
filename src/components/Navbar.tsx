import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS, PERSONAL_INFO, RESUME_PDF_PATH } from "../data/portfolioData";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-soft-grey/15 bg-rich-black/90 shadow-lg backdrop-blur-xl"
          : "bg-rich-black/60 backdrop-blur-md"
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-royal-red via-crimson to-electric-blue"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-3 focus-visible:rounded-lg"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-royal-red/50 bg-charcoal shadow-crimson-glow transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-sm font-bold tracking-wider text-pure-white">
              {PERSONAL_INFO.initials}
            </span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-crimson ring-2 ring-rich-black" />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold tracking-wide text-pure-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-soft-grey">
              Chemical Engg · KPRIET
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? "text-pure-white" : "text-soft-grey hover:text-pure-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-royal-red/50 bg-royal-red/20"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={RESUME_PDF_PATH}
            download="K_Siva_Ganesh_Resume.pdf"
            className="hidden items-center gap-2 rounded-lg border border-royal-red/60 bg-crimson-gradient px-3.5 py-2 text-xs font-semibold text-pure-white shadow-crimson-glow transition-all duration-200 hover:shadow-crimson-intense sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-soft-grey/25 bg-charcoal text-pure-white transition-colors hover:border-royal-red xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-soft-grey/15 bg-rich-black/95 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-royal-red bg-royal-red/20 text-pure-white"
                          : "border-soft-grey/15 bg-charcoal text-soft-grey hover:border-royal-red/45 hover:text-pure-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-soft-grey/15 pt-3">
                <a
                  href={RESUME_PDF_PATH}
                  download="K_Siva_Ganesh_Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-crimson-gradient px-4 py-2.5 text-sm font-semibold text-pure-white shadow-crimson-glow sm:w-auto"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
