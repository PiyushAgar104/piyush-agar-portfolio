import { motion } from "framer-motion";
import { TIMELINE } from "../config";
import { EASE, SectionLabel } from "./anim";

const ACCENTS = ["text-signal", "text-grape", "text-bolt", "text-magenta", "text-signal"];

export default function Timeline() {
  return (
    <section data-testid="timeline-section" className="bg-ink px-5 pb-24 text-bone md:px-10 md:pb-36">
      <SectionLabel index="05" title="EXPERIENCE, EDUCATION & ACHIEVEMENTS" />

      <div className="mt-14 md:mt-24">
        {TIMELINE.map((t, i) => (
          <motion.div
            key={t.label}
            data-testid={`timeline-row-${i + 1}`}
            className="group grid gap-3 border-t border-bone/15 py-8 transition-colors last:border-b md:grid-cols-12 md:items-baseline md:gap-6 md:py-10"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
          >
            <p className={`font-mono text-xs tracking-[0.3em] ${ACCENTS[i]} md:col-span-3`}>
              0{i + 1} — {t.label}
            </p>
            <h3 className="font-display text-2xl uppercase leading-tight tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:col-span-5 md:text-4xl">
              {t.title}
            </h3>
            <p className="font-mono text-xs tracking-[0.2em] text-bone/60 md:col-span-2">{t.org.toUpperCase()}</p>
            <p className="max-w-xs text-sm leading-relaxed text-bone/50 md:col-span-2">{t.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
