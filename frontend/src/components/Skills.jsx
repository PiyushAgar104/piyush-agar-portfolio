import { motion } from "framer-motion";
import { SKILLS } from "../config";
import { EASE, SectionLabel } from "./anim";

const ACCENTS = ["hover:text-signal", "hover:text-grape", "hover:text-bolt", "hover:text-magenta"];

export default function Skills() {
  return (
    <section data-testid="skills-section" className="bg-ink px-5 py-24 text-bone md:px-10 md:py-36">
      <SectionLabel index="04" title="SKILLS & TECHNOLOGIES" />

      <div className="mt-14 space-y-10 md:mt-24 md:space-y-14">
        {SKILLS.map((g, i) => (
          <motion.div
            key={g.group}
            data-testid={`skill-group-${g.group.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            className="grid gap-4 border-t border-bone/15 pt-6 md:grid-cols-12 md:items-baseline"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
          >
            <p className="font-mono text-xs tracking-[0.3em] text-signal md:col-span-3">({g.group})</p>
            <p className="font-display text-2xl uppercase leading-[1.15] tracking-tight md:col-span-9 md:text-5xl">
              {g.items.map((item, j) => (
                <span key={item} className={`cursor-default transition-colors duration-300 ${ACCENTS[i]}`}>
                  {item}
                  {j < g.items.length - 1 && <span className="mx-3 text-bone/25 md:mx-5">/</span>}
                </span>
              ))}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
