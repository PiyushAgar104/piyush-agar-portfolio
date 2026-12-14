import { motion } from "framer-motion";

export const EASE = [0.76, 0, 0.24, 1];

export const scrollToId = (href) => {
  const el = document.querySelector(href);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export function FadeUp({ children, delay = 0, className = "", y = 48, testid }) {
  return (
    <motion.div
      data-testid={testid}
      className={className}
      initial={{ y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MaskLine({ children, delay = 0, className = "", inner = "", play = true }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className={`block will-change-transform ${inner}`}
        initial={{ y: "115%" }}
        animate={play ? { y: "0%" } : { y: "115%" }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function SectionLabel({ index, title, dark = false }) {
  return (
    <FadeUp>
      <div className="flex items-center gap-4">
        <span className="h-2 w-2 rounded-full bg-signal" />
        <p className={`font-mono text-xs tracking-[0.3em] ${dark ? "text-ink/60" : "text-bone/60"}`}>
          {index} — {title}
        </p>
      </div>
    </FadeUp>
  );
}

export function ClipImage({ src, alt, className = "", imgClassName = "", testid }) {
  return (
    <motion.div
      data-testid={testid}
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      <img src={src} alt={alt} loading="lazy" className={`parallax-img h-full w-full object-cover will-change-transform ${imgClassName}`} />
    </motion.div>
  );
}

export function WordReveal({ tokens, className = "", delay = 0 }) {
  return (
    <motion.p className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
      {tokens.map((t, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className={`inline-block will-change-transform ${t.accent ? `font-serifit italic ${t.color || "text-signal"}` : ""}`}
              variants={{
                hidden: { y: "110%" },
                visible: {
                  y: "0%",
                  transition: { duration: 0.7, delay: delay + i * 0.022, ease: EASE },
                },
              }}
            >
              {t.w}
            </motion.span>
          </span>
          {i < tokens.length - 1 && " "}
        </span>
      ))}
    </motion.p>
  );
}
