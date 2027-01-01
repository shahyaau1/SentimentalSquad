import { motion } from "framer-motion";
import { ChevronRight, Crown } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";
import type { Member } from "@/data/team";

type Props = {
  member: Member;
  index: number;
  onOpen: (m: Member) => void;
};

export default function MemberCard({ member, index, onOpen }: Props) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(member)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.985 }}
      whileHover={{ y: -4 }}
      className="group relative w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/80 p-4 text-left transition-colors duration-300 hover:border-lime-400/70 hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 sm:p-5"
      aria-label={`Открыть карточку: ${member.name} (${member.nick})`}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime-400/0 to-transparent transition-all duration-500 group-hover:via-lime-400/80"
      />

      {/* MOBILE: horizontal row */}
      <div className="flex items-center gap-4 sm:hidden">
        <img
          src={member.icon}
          alt={member.name}
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-neutral-700 transition group-active:ring-lime-400"
        />
        <div className="min-w-0 flex-1">
          <AnimatedText as="p" className="block font-mono text-[11px] font-bold tracking-widest text-neutral-500">{num}</AnimatedText>
          <AnimatedText as="h3" delay={0.05} className="font-display block truncate text-lg font-extrabold leading-tight text-white">
            {member.nick}
          </AnimatedText>
          <AnimatedText as="p" delay={0.1} className="block truncate text-sm font-medium text-neutral-400">{member.name}</AnimatedText>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {member.tags.slice(0, 2).map((t) => (
              <AnimatedText key={t} delay={0.15} className="rounded-full bg-neutral-800 px-2 py-0.5 text-[10px] font-medium text-neutral-300 ring-1 ring-neutral-700/70">
                {t}
              </AnimatedText>
            ))}
          </div>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-neutral-500 transition group-hover:text-lime-300" />
      </div>

      {/* SM+: centered card */}
      <div className="hidden sm:block">
        <div className="flex items-start justify-between gap-3">
          <AnimatedText className="font-mono text-sm font-bold tracking-widest text-neutral-500 transition-colors group-hover:text-lime-300">
            {num}
          </AnimatedText>
          {member.role ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-lime-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-black">
              <Crown className="h-3 w-3" /> {member.role}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="relative">
            <img
              src={member.icon}
              alt={member.name}
              loading="lazy"
              className="h-28 w-28 rounded-full object-cover ring-2 ring-neutral-700 transition-all duration-500 group-hover:scale-[1.04] group-hover:ring-lime-400"
            />
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-lime-400/0 blur-xl transition-all duration-500 group-hover:bg-lime-400/25"
            />
          </div>
          <AnimatedText as="h3" delay={0.05} className="font-display mt-4 block text-xl font-extrabold leading-tight text-white">
            {member.nick}
          </AnimatedText>
          <AnimatedText as="p" delay={0.1} className="mt-1 block text-sm font-medium text-neutral-400">{member.name}</AnimatedText>
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {member.tags.slice(0, 3).map((t) => (
            <AnimatedText key={t} delay={0.15} className="rounded-full bg-neutral-800 px-2.5 py-1 text-[11px] font-medium text-neutral-300 ring-1 ring-neutral-700/70">
              {t}
            </AnimatedText>
          ))}
        </div>
      </div>
    </motion.button>
  );
}
