import { motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [recipient, setRecipient] = useState<string>(PERSONAL_INFO.personalEmail);
  const [senderName, setSenderName] = useState<string>("");
  const [senderEmail, setSenderEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [formFeedback, setFormFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setFormFeedback({
        type: "error",
        text: `Clipboard permission unavailable — you can select and copy ${value} directly.`,
      });
    }
  };

  const buildFormattedBody = () => {
    const lines = [
      `Hello K. Siva Ganesh,`,
      ``,
      message.trim(),
      ``,
      `---`,
      `Sent by: ${senderName.trim()}`,
      senderEmail.trim() ? `Reply Email: ${senderEmail.trim()}` : null,
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !subject.trim() || !message.trim()) {
      setFormFeedback({
        type: "error",
        text: "Please complete your name, subject, and message before launching your email client.",
      });
      return;
    }

    const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(buildFormattedBody())}`;

    window.location.href = mailtoUrl;
    setFormFeedback({
      type: "success",
      text: `Opened your default email application addressed to ${recipient}. You can also copy the message text below.`,
    });
  };

  const handleCopyMessage = async () => {
    if (!senderName.trim() || !subject.trim() || !message.trim()) {
      setFormFeedback({
        type: "error",
        text: "Please fill in your name, subject, and message first.",
      });
      return;
    }
    const formatted = `To: ${recipient}\nSubject: ${subject.trim()}\n\n${buildFormattedBody()}`;
    await handleCopy("composer-body", formatted);
    setFormFeedback({
      type: "success",
      text: "Formatted message copied to your clipboard.",
    });
  };

  return (
    <section id="contact" className="relative border-t border-soft-grey/10 bg-rich-black py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Direct Contact & Professional Channels"
          subtitle="Available for internships, collaborative engineering projects, academic discussions, and early industry opportunities."
          icon={<Mail className="h-3.5 w-3.5" />}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-4 lg:col-span-5">
            {/* College Email */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-crimson">
                    College Email
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.collegeEmail}`}
                    className="mt-1.5 block truncate font-display text-base font-semibold text-pure-white transition-colors hover:text-crimson"
                  >
                    {PERSONAL_INFO.collegeEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy("collegeEmail", PERSONAL_INFO.collegeEmail)}
                  aria-label="Copy college email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-soft-grey/20 bg-rich-black text-soft-grey transition-colors hover:border-royal-red hover:text-pure-white"
                >
                  {copiedKey === "collegeEmail" ? (
                    <Check className="h-4 w-4 text-crimson" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Personal Email */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-electric-blue">
                    Personal Email
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.personalEmail}`}
                    className="mt-1.5 block truncate font-display text-base font-semibold text-pure-white transition-colors hover:text-crimson"
                  >
                    {PERSONAL_INFO.personalEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy("personalEmail", PERSONAL_INFO.personalEmail)}
                  aria-label="Copy personal email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-soft-grey/20 bg-rich-black text-soft-grey transition-colors hover:border-electric-blue hover:text-pure-white"
                >
                  {copiedKey === "personalEmail" ? (
                    <Check className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="glass-panel glass-panel-hover rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-soft-grey">
                <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>Phone Numbers</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {PERSONAL_INFO.phones.map((phone) => (
                  <div key={phone.display} className="flex items-center justify-between gap-2">
                    <a
                      href={phone.href}
                      className="font-mono text-sm font-medium text-pure-white transition-colors hover:text-crimson"
                    >
                      {phone.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopy(phone.display, phone.display)}
                      aria-label={`Copy phone number ${phone.display}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-soft-grey/20 bg-rich-black text-soft-grey transition-colors hover:border-royal-red hover:text-pure-white"
                    >
                      {copiedKey === phone.display ? (
                        <Check className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Socials */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm font-semibold text-pure-white">
                    {PERSONAL_INFO.location}
                  </p>
                  <p className="mt-0.5 text-xs text-soft-grey">{PERSONAL_INFO.college}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-soft-grey/15 pt-4">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-electric-blue/40 bg-deep-navy/60 px-3 py-2.5 text-xs font-semibold text-pure-white transition-colors hover:border-electric-blue"
                >
                  <Linkedin className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-royal-red/45 bg-royal-red/15 px-3 py-2.5 text-xs font-semibold text-pure-white transition-colors hover:border-crimson"
                >
                  <Github className="h-4 w-4 text-crimson" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Honest Direct Email Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl border-royal-red/35 p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-pure-white sm:text-2xl">
              Direct Email Composer
            </h3>
            <p className="mt-1.5 text-sm text-soft-grey">
              Draft your message below to open it directly in your default email application or copy
              it for any webmail client.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <span className="mb-2 block font-mono text-xs uppercase tracking-wider text-soft-grey">
                  Recipient Mailbox
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { label: "Personal Email", email: PERSONAL_INFO.personalEmail },
                    { label: "College Email", email: PERSONAL_INFO.collegeEmail },
                  ].map((option) => {
                    const selected = recipient === option.email;
                    return (
                      <button
                        key={option.email}
                        type="button"
                        onClick={() => setRecipient(option.email)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          selected
                            ? "border-royal-red bg-royal-red/15 text-pure-white shadow-crimson-glow"
                            : "border-soft-grey/20 bg-rich-black text-soft-grey hover:border-soft-grey/40"
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-crimson">
                          {option.label}
                        </p>
                        <p className="mt-0.5 truncate text-xs font-medium text-pure-white">
                          {option.email}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-soft-grey"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-soft-grey/20 bg-rich-black px-4 py-3 text-sm text-pure-white placeholder:text-soft-grey/50 focus:border-royal-red focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-soft-grey"
                  >
                    Your Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-soft-grey/20 bg-rich-black px-4 py-3 text-sm text-pure-white placeholder:text-soft-grey/50 focus:border-electric-blue focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-soft-grey"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className="w-full rounded-xl border border-soft-grey/20 bg-rich-black px-4 py-3 text-sm text-pure-white placeholder:text-soft-grey/50 focus:border-royal-red focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-soft-grey"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message for K. Siva Ganesh..."
                  className="w-full resize-y rounded-xl border border-soft-grey/20 bg-rich-black px-4 py-3 text-sm text-pure-white placeholder:text-soft-grey/50 focus:border-royal-red focus:outline-none"
                  required
                />
              </div>

              {formFeedback && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                    formFeedback.type === "error"
                      ? "border-crimson bg-royal-red/15 text-pure-white"
                      : "border-electric-blue/50 bg-deep-navy/70 text-pure-white"
                  }`}
                >
                  {formFeedback.text}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-crimson-gradient px-6 py-3 text-sm font-semibold text-pure-white shadow-crimson-glow transition-all hover:shadow-crimson-intense"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose in Email App</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyMessage()}
                  className="inline-flex items-center gap-2 rounded-xl border border-soft-grey/25 bg-rich-black px-5 py-3 text-sm font-semibold text-pure-white transition-colors hover:border-electric-blue"
                >
                  {copiedKey === "composer-body" ? (
                    <Check className="h-4 w-4 text-electric-blue" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-soft-grey" aria-hidden="true" />
                  )}
                  <span>Copy Message Text</span>
                </button>
              </div>

              <p className="text-xs text-soft-grey">
                Static GitHub Pages hosting: clicking Compose launches your local email app via{" "}
                <span className="font-mono text-pure-white">mailto:</span> rather than simulating a
                hidden backend submission.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
