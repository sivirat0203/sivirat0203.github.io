import { Download, ExternalLink, Eye, FileText, Info } from "lucide-react";
import { useState } from "react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_RECORDS,
  PERSONAL_INFO,
  PROFESSIONAL_SUMMARY,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILLS,
} from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

export function ResumeSection() {
  const supportsInlinePdf =
    typeof navigator !== "undefined" &&
    "pdfViewerEnabled" in navigator &&
    navigator.pdfViewerEnabled === false
      ? false
      : true;

  const [viewMode, setViewMode] = useState<"pdf" | "dossier">(supportsInlinePdf ? "pdf" : "dossier");

  const programmingSkills = SKILLS.filter((s) => s.group === "programming")
    .map((s) => s.name)
    .join(", ");
  const productivitySkills = SKILLS.filter((s) => s.group === "productivity")
    .map((s) => s.name)
    .join(", ");
  const coreStrengths = SKILLS.filter((s) => s.group === "strengths")
    .map((s) => s.name)
    .join(", ");

  const pdfFallback = (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <FileText className="h-12 w-12 text-crimson" aria-hidden="true" />
      <p className="max-w-md text-sm text-soft-grey">
        Inline PDF preview is unavailable in this browser viewport. Download the A4 PDF directly,
        open it in a new tab, or switch to the Structured View.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={RESUME_PDF_PATH}
          download="K_Siva_Ganesh_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-crimson-gradient px-5 py-2.5 text-sm font-semibold text-pure-white"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
        <button
          type="button"
          onClick={() => setViewMode("dossier")}
          className="rounded-xl border border-soft-grey/30 bg-charcoal px-5 py-2.5 text-sm font-semibold text-pure-white"
        >
          Open Structured View
        </button>
      </div>
    </div>
  );

  return (
    <section
      id="resume"
      className="relative border-t border-soft-grey/10 bg-charcoal/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Curriculum Vitae"
            title="Resume Preview & PDF Download"
            subtitle="Compiled directly from verified portfolio details and formatted into a clean, print-ready A4 PDF document."
            icon={<FileText className="h-3.5 w-3.5" />}
          />

          <div className="mb-10 flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              download="K_Siva_Ganesh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson-gradient px-5 py-3 text-sm font-semibold text-pure-white shadow-crimson-glow transition-all hover:shadow-crimson-intense"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-soft-grey/25 bg-rich-black px-4 py-3 text-sm font-semibold text-pure-white transition-colors hover:border-electric-blue hover:text-electric-blue"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>
          </div>
        </div>

        {/* Mode Switcher & Transparency Note */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-soft-grey/15 bg-rich-black/80 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-xl border border-soft-grey/20 bg-charcoal p-1">
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === "pdf"
                  ? "bg-crimson-gradient text-pure-white shadow-crimson-glow"
                  : "text-soft-grey hover:text-pure-white"
              }`}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Embedded PDF Preview</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("dossier")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === "dossier"
                  ? "bg-crimson-gradient text-pure-white shadow-crimson-glow"
                  : "text-soft-grey hover:text-pure-white"
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Structured View</span>
            </button>
          </div>

          <p className="flex items-center gap-2 text-xs text-soft-grey">
            <Info className="h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
            <span>
              Generated automatically from the verified resume details in this portfolio.
            </span>
          </p>
        </div>

        {viewMode === "pdf" ? (
          <div className="glass-panel overflow-hidden rounded-2xl border-royal-red/35">
            <div className="flex items-center justify-between border-b border-soft-grey/15 bg-rich-black px-5 py-3">
              <span className="font-mono text-xs text-soft-grey">
                assets/resume/K_Siva_Ganesh_Resume.pdf
              </span>
              <span className="rounded bg-deep-navy px-2.5 py-0.5 font-mono text-[11px] text-pure-white">
                A4 PDF
              </span>
            </div>

            <div className="bg-rich-black">
              {supportsInlinePdf ? (
                <object
                  data={`${RESUME_PDF_PATH}#view=FitH`}
                  type="application/pdf"
                  aria-label="Embedded PDF preview of K. Siva Ganesh Resume"
                  className="h-[640px] w-full sm:h-[760px]"
                >
                  {pdfFallback}
                </object>
              ) : (
                pdfFallback
              )}
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-2xl border-royal-red/35 p-6 sm:p-10">
            <div className="border-b border-soft-grey/20 pb-6">
              <h3 className="font-display text-2xl font-bold text-pure-white sm:text-3xl">
                {PERSONAL_INFO.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-crimson">
                {PERSONAL_INFO.department} — {PERSONAL_INFO.academicStatus} · {PERSONAL_INFO.college}
              </p>
              <p className="mt-2 font-mono text-xs text-soft-grey">
                {PERSONAL_INFO.location} · {PERSONAL_INFO.collegeEmail} · {PERSONAL_INFO.personalEmail}{" "}
                · {PERSONAL_INFO.phones.map((p) => p.display).join(" / ")}
              </p>
            </div>

            <div className="mt-6 space-y-7 text-sm">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                  Professional Summary
                </h4>
                <p className="mt-2 leading-relaxed text-pure-white/90">{PROFESSIONAL_SUMMARY}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                  Education
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {EDUCATION_RECORDS.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-soft-grey/15 bg-rich-black/80 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-pure-white">{edu.degree}</p>
                        <span className="font-mono text-xs text-electric-blue">{edu.highlight}</span>
                      </div>
                      <p className="mt-1 text-xs text-soft-grey">
                        {edu.institution} ({edu.period})
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                  Projects & Innovation
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {PROJECTS.map((p) => (
                    <li key={p.id} className="text-soft-grey">
                      <span className="font-semibold text-pure-white">{p.title}:</span> {p.summary}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                  Technical & Professional Skills
                </h4>
                <div className="mt-2 space-y-1.5 text-soft-grey">
                  <p>
                    <span className="font-semibold text-pure-white">Programming Languages:</span>{" "}
                    {programmingSkills}
                  </p>
                  <p>
                    <span className="font-semibold text-pure-white">Productivity Tools:</span>{" "}
                    {productivitySkills}
                  </p>
                  <p>
                    <span className="font-semibold text-pure-white">Core Strengths:</span>{" "}
                    {coreStrengths}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                    Courses & Workshops
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-soft-grey">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        <span className="font-semibold text-pure-white">{c.title}</span> — {c.issuer}{" "}
                        ({c.date})
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-crimson">
                    Achievements & Activities
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-soft-grey">
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a.id}>
                        <span className="font-semibold text-pure-white">{a.title}:</span> {a.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
