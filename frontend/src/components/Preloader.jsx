import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE, MaskLine } from "./anim";

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(onDone, 150);
      return () => clearTimeout(t);
    }
    let v = 0;
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 11));
      setN(v);
      if (v >= 100) clearInterval(id);
    }, 80);
    const t = setTimeout(onDone, 2100);
    return () => {
      clearInterval(id);
      clearTimeout(t);
    };
  }, [onDone]);

  return (
    <motion.div
      data-testid="preloader"
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-5 py-8 md:px-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-signal" />
        <p className="font-mono text-xs tracking-[0.3em] text-bone/60">PORTFOLIO — ©2025</p>
      </div>
      <div className="font-display leading-[0.85] text-bone">
        <MaskLine inner="text-[clamp(3rem,12vw,11rem)]" play>
          PIYUSH AGAR
        </MaskLine>
        <MaskLine inner="text-[clamp(3rem,12vw,11rem)] text-outline" delay={0.15} play>
          PORTFOLIO
        </MaskLine>
      </div>
      <div className="flex items-end justify-between">
        <p className="font-mono text-xs tracking-[0.3em] text-bone/60">LOADING EXPERIENCE</p>
        <p className="font-display text-6xl md:text-8xl text-signal tabular-nums" data-testid="preloader-counter">
          {n}
        </p>
      </div>
    </motion.div>
  );
}
