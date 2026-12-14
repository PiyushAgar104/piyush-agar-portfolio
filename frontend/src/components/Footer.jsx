import { ArrowUp } from "lucide-react";
import { PROFILE } from "../config";
import { scrollToId } from "./anim";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-ink px-5 pb-10 text-bone md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-bone/15 pt-8">
        <p className="font-display text-2xl tracking-tight md:text-4xl">
          PIYUSH AGAR<span className="text-signal">.</span>
        </p>
        <div className="flex items-center gap-8">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            data-testid="footer-github-link"
            className="font-mono text-[10px] tracking-[0.25em] text-bone/50 transition-colors hover:text-bone"
          >
            GITHUB
          </a>
          <p className="font-mono text-[10px] tracking-[0.25em] text-bone/40">
            ©{new Date().getFullYear()} — DESIGNED & BUILT BY PIYUSH AGAR
          </p>
          <button
            data-testid="back-to-top-button"
            onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/30 transition-colors hover:bg-signal hover:text-ink"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
