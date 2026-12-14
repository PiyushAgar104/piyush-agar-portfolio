import { useState } from "react";
import { ArrowUpRight, Github, Send } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "../config";
import { FadeUp, MaskLine, SectionLabel } from "./anim";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.detail || "failed");
      toast.success("Thank you! Your message has been sent successfully. I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Unable to send your message right now. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const field =
    "w-full border-b border-bone/25 bg-transparent py-4 font-mono text-sm tracking-wider text-bone placeholder:text-bone/30 outline-none transition-colors focus:border-signal";

  return (
    <section id="contact" data-testid="contact-section" className="bg-ink px-5 pb-16 pt-24 text-bone md:px-10 md:pt-36">
      <SectionLabel index="07" title="CONTACT" />

      <h2 className="mt-12 font-display leading-[0.88] tracking-tight md:mt-16">
        <MaskLine inner="text-[clamp(2.8rem,9.5vw,10rem)]" play>HAVE A PROJECT</MaskLine>
        <MaskLine inner="text-[clamp(2.8rem,9.5vw,10rem)] text-outline" play>IN MIND?</MaskLine>
      </h2>
      <FadeUp>
        <p className="mt-8 font-serifit text-xl italic text-magenta md:text-2xl">
          Let's build something meaningful together.
        </p>
      </FadeUp>

      <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12">
        <form onSubmit={submit} data-testid="contact-form" className="md:col-span-7" noValidate={false}>
          <div className="grid gap-8 md:grid-cols-2">
            <FadeUp>
              <label htmlFor="c-name" className="font-mono text-[10px] tracking-[0.3em] text-bone/50">
                YOUR NAME *
              </label>
              <input
                id="c-name"
                data-testid="contact-name-input"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className={field}
              />
            </FadeUp>
            <FadeUp delay={0.05}>
              <label htmlFor="c-email" className="font-mono text-[10px] tracking-[0.3em] text-bone/50">
                YOUR EMAIL *
              </label>
              <input
                id="c-email"
                data-testid="contact-email-input"
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@company.com"
                className={field}
              />
            </FadeUp>
          </div>
          <FadeUp delay={0.05}>
            <label htmlFor="c-subject" className="font-mono text-[10px] tracking-[0.3em] text-bone/50">
              SUBJECT *
            </label>
            <input
              id="c-subject"
              data-testid="contact-subject-input"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Project Inquiry"
              className={field}
            />
          </FadeUp>
          <FadeUp delay={0.1}>
            <label htmlFor="c-message" className="font-mono text-[10px] tracking-[0.3em] text-bone/50">
              PROJECT DETAILS *
            </label>
            <textarea
              id="c-message"
              data-testid="contact-message-input"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project..."
              className={`${field} resize-none`}
            />
          </FadeUp>
          <FadeUp delay={0.15}>
            <button
              type="submit"
              data-testid="contact-submit-button"
              disabled={sending}
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-signal px-10 py-4 font-mono text-xs tracking-[0.25em] text-ink transition-all hover:bg-bone disabled:opacity-50"
            >
              {sending ? "SENDING..." : "SEND MESSAGE"}
              <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </FadeUp>
        </form>

        <div className="md:col-span-4 md:col-start-9">
          <FadeUp>
            <p className="font-mono text-[10px] tracking-[0.3em] text-bone/50">ELSEWHERE</p>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-github-link"
                  className="group flex items-center justify-between border-b border-bone/15 py-4 transition-colors hover:border-signal"
                >
                  <span className="flex items-center gap-3 font-mono text-sm tracking-[0.2em]">
                    <Github size={16} /> GITHUB
                  </span>
                  <ArrowUpRight size={16} className="text-bone/40 transition-all group-hover:text-signal" />
                </a>
              </li>
              {PROFILE.email && (
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-testid="contact-email-link"
                    className="group flex items-center justify-between border-b border-bone/15 py-4 transition-colors hover:border-signal"
                  >
                    <span className="font-mono text-sm tracking-[0.2em]">{PROFILE.email}</span>
                    <ArrowUpRight size={16} className="text-bone/40 transition-all group-hover:text-signal" />
                  </a>
                </li>
              )}
              {PROFILE.linkedin && (
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    data-testid="contact-linkedin-link"
                    className="group flex items-center justify-between border-b border-bone/15 py-4 transition-colors hover:border-signal"
                  >
                    <span className="font-mono text-sm tracking-[0.2em]">LINKEDIN</span>
                    <ArrowUpRight size={16} className="text-bone/40 transition-all group-hover:text-signal" />
                  </a>
                </li>
              )}
            </ul>
            <p className="mt-10 font-mono text-[10px] leading-relaxed tracking-[0.2em] text-bone/40">
              EVERY MESSAGE LANDS DIRECTLY IN MY INBOX — HIT SEND AND I'LL REPLY TO YOUR EMAIL.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
