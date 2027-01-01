import { MEMBERS } from "@/data/team";

export default function Marquee() {
  const words = MEMBERS.map((m) => m.nick);
  const row = [...words, ...words];
  return (
    <div
      className="relative overflow-hidden border-y border-neutral-800 bg-neutral-950 py-3.5"
      aria-hidden
    >
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-neutral-400">
              {w}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
