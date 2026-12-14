import { Asterisk } from "lucide-react";

export default function Ticker({ items, className = "", reverse = false, duration = "34s", testid }) {
  const Row = ({ hidden = false }) => (
    <span className="flex items-center" aria-hidden={hidden || undefined}>
      {items.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap font-display text-3xl uppercase md:text-6xl">{w}</span>
          <Asterisk size={34} className="mx-6 shrink-0 opacity-70 md:mx-10 md:size-11" />
        </span>
      ))}
    </span>
  );

  return (
    <div data-testid={testid} className={`ticker select-none overflow-hidden py-4 md:py-6 ${className}`}>
      <div
        className={`ticker-track flex w-max items-center ${reverse ? "ticker-reverse" : ""}`}
        style={{ animationDuration: duration }}
      >
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
