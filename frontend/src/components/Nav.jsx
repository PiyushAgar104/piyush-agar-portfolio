import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "../config";
import { EASE, scrollToId } from "./anim";

export default function Nav({ loaded }) {
  const [open, setOpen] = useState(false);

  const go = (href) => {
    setOpen(false);
    window.__lenis?.start();
    setTimeout(() => scrollToId(href), open ? 350 : 0);
  };

  const toggle = () => {
    setOpen((o) => {
      if (!o) window.__lenis?.stop();
      else window.__lenis?.start();
      return !o;
    });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 mix-blend-difference"
        initial={{ y: -80 }}
        animate={loaded ? { y: 0 } : { y: -80 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      >
        <nav className="flex items-center justify-between px-5 py-5 md:px-10" aria-label="Main navigation">
          <button
            data-testid="nav-logo"
            onClick={() => go("#top")}
            className="font-mono text-sm font-medium tracking-[0.2em] text-bone"
          >
            P.AGAR<span className="text-bone/50">©</span>
          </button>
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  data-testid={l.testid}
                  onClick={() => go(l.href)}
                  className="group relative font-mono text-xs tracking-[0.25em] text-bone/80 transition-colors hover:text-bone"
                >
                  {l.label.toUpperCase()}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-bone transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>
          <button
            data-testid="nav-lets-talk"
            onClick={() => go("#contact")}
            className="hidden items-center gap-1.5 rounded-full border border-bone/40 px-5 py-2 font-mono text-xs tracking-[0.2em] text-bone transition-colors hover:bg-bone hover:text-ink md:flex"
          >
            LET'S TALK <ArrowUpRight size={13} />
          </button>
          <button
            data-testid="menu-toggle-button"
            onClick={toggle}
            aria-label={open ? "Close menu" : "Open menu"}
            className="text-bone md:hidden"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="menu-overlay"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-6"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="space-y-2">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.button
                    data-testid={`menu-link-${l.label.toLowerCase()}`}
                    onClick={() => go(l.href)}
                    className="flex items-baseline gap-4 font-display text-6xl text-bone"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: EASE }}
                  >
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    {l.label.toUpperCase()}
                  </motion.button>
                </li>
              ))}
            </ul>
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-testid="menu-github-link"
              className="mt-12 flex items-center gap-2 font-mono text-sm tracking-[0.25em] text-bone/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              GITHUB <ArrowUpRight size={14} />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
