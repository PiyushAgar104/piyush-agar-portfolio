import { motion } from "framer-motion";
import { PROFILE } from "../config";
import { EASE, FadeUp, SectionLabel, WordReveal } from "./anim";

const FACTS = [
  ["EDUCATION", "B.TECH — AI & DATA SCIENCE"],
  ["UNIVERSITY", "POORNIMA UNIVERSITY"],
  ["FOCUS", "AI / DATA / WEB"],
  ["MODE", "FREELANCE & PROJECTS"],
];

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="bg-bone px-5 py-24 text-ink md:px-10 md:py-36">
      <SectionLabel index="01" title="ABOUT ME" dark />

      <div className="mt-12 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          <motion.p
            className="font-serifit text-2xl italic leading-snug md:text-4xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {PROFILE.aboutLead}
          </motion.p>
          <WordReveal
            className="mt-6 max-w-3xl text-2xl font-medium leading-[1.25] tracking-tight md:mt-8 md:text-[2.6rem] md:leading-[1.15]"
            delay={0.05}
            tokens={[
              { w: "A" }, { w: "developer" }, { w: "working" }, { w: "at" }, { w: "the" }, { w: "intersection" },
              { w: "of" },
              { w: "AI,", accent: true, color: "text-grape" }, { w: "data", accent: true, color: "text-bolt" }, { w: "and" },
              { w: "software", accent: true, color: "text-magenta" }, { w: "engineering." },
              { w: "I" }, { w: "build" }, { w: "intelligent" }, { w: "applications," }, { w: "analyze" },
              { w: "data" }, { w: "to" }, { w: "uncover" }, { w: "insights," }, { w: "and" }, { w: "turn" }, { w: "ideas" },
              { w: "into" }, { w: "practical" }, { w: "digital" }, { w: "products." },
            ]}
          />

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:max-w-2xl md:grid-cols-4">
            {FACTS.map(([k, v], i) => (
              <FadeUp key={k} delay={i * 0.08}>
                <p className="font-mono text-[10px] tracking-[0.25em] text-ink/50">{k}</p>
                <p className="mt-2 font-mono text-xs font-medium leading-relaxed tracking-wider md:text-[13px]">{v}</p>
              </FadeUp>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <FadeUp delay={0.15}>
            <div className="group relative overflow-hidden">
              <img
                src={PROFILE.aboutImage}
                alt="Piyush Agar"
                loading="lazy"
                style={{ objectPosition: "50% 30%" }}
                className="aspect-[3/4] w-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 md:aspect-[4/5]"
              />
              <span className="absolute bottom-3 left-3 bg-ink px-2 py-1 font-mono text-[9px] tracking-[0.25em] text-bone">
                PIYUSH AGAR
              </span>
            </div>
            <p className="mt-4 max-w-xs font-mono text-[11px] leading-relaxed tracking-wider text-ink/50">
              BUILDING ACROSS MACHINE LEARNING, ANALYTICS AND THE WEB — FROM MODEL TO SHIPPED PRODUCT.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
