import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "../config";
import { ClipImage, FadeUp, SectionLabel } from "./anim";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: img.closest("[data-frame]"), start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={ref} data-testid="projects-section" className="bg-bone px-5 py-24 text-ink md:px-10 md:py-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionLabel index="03" title="SELECTED PROJECTS" dark />
        <FadeUp>
          <p className="font-display text-4xl md:text-6xl">WORK <span className="text-signal">/3</span></p>
        </FadeUp>
      </div>

      <div className="mt-16 space-y-24 md:mt-28 md:space-y-36">
        {PROJECTS.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.num} data-testid={`project-showcase-${p.num}`} className="border-t border-ink/15 pt-10">
              <div className={`flex items-start justify-between gap-6 ${flip ? "md:flex-row-reverse" : ""}`}>
                <FadeUp>
                  <p className="text-outline-ink font-display text-6xl leading-none md:text-[9rem]" aria-hidden="true">
                    {p.num}
                  </p>
                </FadeUp>
                <FadeUp delay={0.1} className="pt-2 md:pt-6">
                  <p className="font-mono text-[10px] tracking-[0.3em] text-ink/50 md:text-xs">
                    PROJECT — {p.num} / 03
                  </p>
                </FadeUp>
              </div>

              <div data-frame="true" className={`mt-6 md:mt-10 ${flip ? "md:ml-auto" : ""} md:w-[82%]`}>
                <div className="group relative">
                  <ClipImage
                    src={p.image}
                    alt={p.alt}
                    testid={`project-image-${p.num}`}
                    className="aspect-[16/10] w-full border border-ink/10"
                    imgClassName="grayscale-[0.2]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-signal/0 transition-colors duration-500 group-hover:bg-signal/10" />
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-12 md:gap-8">
                <FadeUp className="md:col-span-5">
                  <h3 className="font-display text-3xl leading-[0.95] tracking-tight md:text-5xl">{p.title}</h3>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      data-testid={`project-live-${p.num}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-[11px] tracking-[0.2em] text-bone transition-colors hover:bg-signal hover:text-ink"
                    >
                      LIVE DEMO
                      <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" />
                    </a>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`project-github-${p.num}`}
                        className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 font-mono text-[11px] tracking-[0.2em] transition-colors hover:bg-ink hover:text-bone"
                      >
                        <Github size={14} /> GITHUB
                      </a>
                    )}
                  </div>
                </FadeUp>
                <FadeUp delay={0.1} className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-ink/70 md:text-base">{p.desc}</p>
                </FadeUp>
                <FadeUp delay={0.15} className="md:col-span-3">
                  <p className="font-mono text-[10px] tracking-[0.25em] text-ink/50">STACK</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <li key={t} className="border border-ink/20 px-3 py-1 font-mono text-[10px] tracking-wider">
                        {t.toUpperCase()}
                      </li>
                    ))}
                  </ul>
                </FadeUp>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
