import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SERVICE_NOTE } from "../config";
import { EASE, FadeUp, SectionLabel, scrollToId } from "./anim";

const ACCENTS = ["text-signal", "text-grape", "text-bolt", "text-magenta"];

export default function Services() {
  return (
    <section data-testid="services-section" className="bg-ink px-5 py-24 text-bone md:px-10 md:py-36">
      <SectionLabel index="02" title="FREELANCE SERVICES" />

      <div className="mt-12 md:mt-20">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.num}
            data-testid={`service-row-${s.num}`}
            className="group relative cursor-default overflow-hidden border-t border-bone/15 py-8 transition-colors duration-500 last:border-b hover:border-bone/30 md:py-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
          >
            <div className="absolute inset-0 translate-y-full bg-bone transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <div className="relative grid items-center gap-4 px-1 transition-colors duration-500 group-hover:text-ink md:grid-cols-12 md:gap-6">
              <p className={`font-mono text-sm ${ACCENTS[i]} md:col-span-1`}>({s.num})</p>
              <h3 className="font-display text-3xl uppercase leading-none tracking-tight transition-transform duration-500 group-hover:translate-x-3 md:col-span-5 md:text-6xl">
                {s.title}
              </h3>
              <p className="max-w-sm font-mono text-[11px] leading-relaxed tracking-wider text-bone/50 transition-colors duration-500 group-hover:text-ink/70 md:col-span-3 md:text-xs">
                {s.desc}
              </p>
              <div className="md:col-span-2 md:justify-self-end md:text-right">
                <p className="font-mono text-[10px] tracking-[0.25em] text-bone/50 transition-colors duration-500 group-hover:text-ink/60">
                  STARTING AT
                </p>
                <p
                  data-testid={`service-price-${s.num}`}
                  className={`font-display text-2xl ${ACCENTS[i]} md:text-3xl`}
                >
                  {s.price}
                </p>
              </div>
              <div className="hidden justify-end md:col-span-1 md:flex">
                <a
                  href="#contact"
                  data-testid={`service-quote-${s.num}`}
                  aria-label={`Get a quote for ${s.title}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId("#contact");
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/30 transition-colors duration-500 group-hover:border-ink/50"
                >
                  <ArrowUpRight
                    size={22}
                    className="-translate-x-2 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <FadeUp>
        <p
          data-testid="services-pricing-note"
          className="mt-12 max-w-2xl font-mono text-[10px] leading-relaxed tracking-[0.2em] text-bone/40"
        >
          {SERVICE_NOTE}
        </p>
      </FadeUp>
    </section>
  );
}
