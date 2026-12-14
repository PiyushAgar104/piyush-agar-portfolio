import { Download, FileText } from "lucide-react";
import { PROFILE } from "../config";
import { FadeUp, SectionLabel } from "./anim";

export default function ResumeSection() {
  return (
    <section id="resume" data-testid="resume-section" className="bg-bone px-5 py-24 text-ink md:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <SectionLabel index="06" title="RESUME" dark />
          <FadeUp>
            <h2 className="mt-8 font-display text-5xl leading-[0.9] tracking-tight md:text-8xl">
              THE FULL
              <br />
              STORY<span className="text-signal">.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink/70">
              Education, projects, skills and achievements — compiled in a single document. View it in the browser or
              download the PDF.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                data-testid="resume-view-button"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-mono text-xs tracking-[0.2em] text-bone transition-colors hover:bg-signal hover:text-ink"
              >
                <FileText size={15} />
                VIEW RESUME
              </a>
              <a
                href={PROFILE.resume}
                download="Piyush_Agar_Resume.pdf"
                data-testid="resume-download-button"
                className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-8 py-4 font-mono text-xs tracking-[0.2em] transition-colors hover:bg-ink hover:text-bone"
              >
                <Download size={15} />
                DOWNLOAD PDF
              </a>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-8 font-mono text-[10px] leading-relaxed tracking-[0.2em] text-ink/40">
              NOTE — THIS IS AN AUTO-GENERATED PLACEHOLDER PDF. REPLACE /PUBLIC/PIYUSH_AGAR_RESUME.PDF WITH THE
              ORIGINAL RESUME.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={0.1} className="md:col-span-5">
          <button
            data-testid="resume-preview-card"
            onClick={() => window.open(PROFILE.resume, "_blank")}
            aria-label="Open resume PDF"
            className="group mx-auto block w-full max-w-sm rotate-1 bg-[#F4F0E7] p-8 text-left shadow-[0_30px_60px_-20px_rgba(14,13,11,0.35)] transition-transform duration-500 hover:rotate-0 hover:-translate-y-2 md:p-10"
          >
            <p className="font-display text-3xl tracking-tight">PIYUSH AGAR</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-ink/60">
              AI/ML DEVELOPER · DATA ANALYST · FULL-STACK DEVELOPER
            </p>
            <div className="mt-8 space-y-5">
              {[
                ["EDUCATION", "B.Tech — AI & Data Science, Poornima University"],
                ["PROJECTS", "Social Media Analysis AI · DataLens AI · God's Eye"],
                ["SKILLS", "Python · SQL · React · ML · OpenCV · Git"],
                ["ACHIEVEMENTS", "IIT Roorkee E-Cell Ambassador · Hackathons"],
              ].map(([h, body]) => (
                <div key={h}>
                  <p className="font-mono text-[9px] tracking-[0.3em] text-signal">{h}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/80">{body}</p>
                  <div className="mt-2 h-px w-full bg-ink/10" />
                </div>
              ))}
            </div>
            <p className="mt-8 font-mono text-[9px] tracking-[0.25em] text-ink/40 transition-colors group-hover:text-signal">
              OPEN PDF →
            </p>
          </button>
        </FadeUp>
      </div>
    </section>
  );
}
