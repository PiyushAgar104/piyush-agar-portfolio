import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Github, Mail } from "lucide-react";
import { PROFILE } from "../config";
import { EASE, scrollToId } from "./anim";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ loaded }) {
  const ref = useRef(null);
  const play = loaded && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const instant = loaded && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-portrait img", {
        yPercent: 14,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-watermark", {
        xPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-meta", {
        opacity: 0.25,
        y: -24,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom 45%", scrub: true },
      });
      gsap.to(".hero-word-1", {
        xPercent: -5,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-word-2", {
        xPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [loaded]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-6 pt-24 md:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <p className="hero-watermark absolute -right-4 top-16 select-none font-display text-[26vw] leading-none text-bone/[0.045] md:top-8">
          AI/DS
        </p>
        <span className="float-dot absolute left-[7%] top-[30%] h-2.5 w-2.5 rounded-full bg-grape/70" />
        <span className="float-dot absolute right-[14%] top-[22%] h-2 w-2 rounded-full bg-bolt/70" style={{ animationDelay: "-2s" }} />
        <span className="float-dot absolute bottom-[38%] right-[30%] h-2 w-2 rounded-full bg-magenta/70" style={{ animationDelay: "-4s" }} />
      </div>

      <motion.div
        className="mb-6 flex items-center justify-between md:mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: play || instant ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          <p className="font-mono text-[11px] tracking-[0.3em] text-bone/70 md:text-xs">{PROFILE.eyebrow}</p>
        </div>
        <p className="hidden font-mono text-xs tracking-[0.3em] text-bone/40 md:block">FOLIO ©2025</p>
      </motion.div>

      <h1 className="relative z-10 font-display leading-[0.84] text-bone" aria-label="Piyush Agar">
        <span className="block overflow-hidden">
          <span className="hero-word-1 block will-change-transform">
            <motion.span
              data-testid="hero-name-line-1"
              className="block text-[clamp(4.2rem,17.5vw,19rem)]"
              initial={{ y: "112%" }}
              animate={play || instant ? { y: "0%" } : {}}
              transition={{ duration: 1.1, delay: play ? 0.15 : 0, ease: EASE }}
            >
              {PROFILE.firstName}
            </motion.span>
          </span>
        </span>
        <div className="flex items-end gap-[3vw] md:gap-[2.5vw]">
          <motion.div
            className="hero-portrait relative aspect-[3/4] w-[36vw] shrink-0 overflow-hidden md:w-[23vw] md:max-w-[350px]"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={play || instant ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
            transition={{ duration: 1.2, delay: play ? 0.45 : 0, ease: EASE }}
          >
            <span aria-hidden="true" className="absolute -right-2 -top-2 z-10 h-full w-full border-2 border-signal" />
            <img
              src={PROFILE.portrait}
              alt="Portrait of Piyush Agar"
              className="h-full w-full scale-110 object-cover grayscale"
            />
            <span className="absolute bottom-2 left-2 bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-bone md:text-[10px]">
              PORTRAIT — P.AGAR
            </span>
          </motion.div>
          <span className="block overflow-hidden">
            <span className="hero-word-2 block will-change-transform">
              <motion.span
                data-testid="hero-name-line-2"
                className="block text-[clamp(4.2rem,17.5vw,19rem)]"
                initial={{ y: "112%" }}
                animate={play || instant ? { y: "0%" } : {}}
                transition={{ duration: 1.1, delay: play ? 0.3 : 0, ease: EASE }}
              >
                {PROFILE.lastName}
                <span className="text-signal">.</span>
              </motion.span>
            </span>
          </span>
        </div>
      </h1>

      <motion.div
        className="hero-meta relative z-10 mt-8 grid gap-8 border-t border-bone/15 pt-6 md:mt-12 md:grid-cols-12 md:items-end"
        initial={{ opacity: 0, y: 24 }}
        animate={play || instant ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: play ? 1 : 0, ease: EASE }}
      >
        <div className="md:col-span-6 lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.18em] text-signal md:text-xs">{PROFILE.rolesLine}</p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-bone/70 md:text-lg">
            I build intelligent applications, analyze data to uncover insights, and turn ideas into practical digital
            products.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              data-testid="hero-cta-projects"
              onClick={() => scrollToId("#projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-8 py-3.5 font-mono text-[11px] tracking-[0.2em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-bone"
            >
              VIEW PROJECTS
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-45" />
            </button>
            <button
              data-testid="hero-cta-contact"
              onClick={() => scrollToId("#contact")}
              className="inline-flex items-center gap-2 rounded-full border border-bone/30 px-8 py-3.5 font-mono text-[11px] tracking-[0.2em] transition-colors duration-300 hover:border-signal hover:text-signal"
            >
              GET IN TOUCH
            </button>
          </div>
        </div>
        <div className="flex items-end justify-between gap-6 md:col-span-6 md:justify-end lg:col-span-7">
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-testid="hero-github-link"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 text-bone/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-bone hover:bg-bone hover:text-ink"
            >
              <Github size={16} />
            </a>
            {PROFILE.email && (
              <a
                href={`mailto:${PROFILE.email}`}
                data-testid="hero-email-link"
                aria-label="Email Piyush"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 text-bone/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal hover:bg-signal hover:text-ink"
              >
                <Mail size={16} />
              </a>
            )}
          </div>
          <button
            data-testid="hero-scroll-indicator"
            onClick={() => scrollToId("#about")}
            aria-label="Scroll to about section"
            className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-bone/60 transition-colors hover:text-bone"
          >
            SCROLL
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/30 transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
              <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
                <ArrowDown size={15} />
              </motion.span>
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
