import { Sparkle } from "lucide-react";

const WORDS = [
  "Sentimental Squad",
  "0wner",
  "фантомный дефер",
  "brusik shop",
  "стержень имеется",
  "топ-1 PvP разума",
  "они меня не пройдут",
  "3 дня без сна",
  "Clan · Friends",
];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.04] py-4 backdrop-blur-sm" aria-hidden>
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/70">
              {w}
            </span>
            <Sparkle className="h-4 w-4 text-amber-300" />
          </span>
        ))}
      </div>
    </div>
  );
}
