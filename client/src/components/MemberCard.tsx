import { motion } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import type { Member } from "@/data/team";

type Props = {
  member: Member;
  index: number;
  onOpen: (m: Member) => void;
};

export default function MemberCard({ member, index, onOpen }: Props) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(member)}
      initial={{ opacity: 0, y: 48, rotate: index % 2 === 0 ? -2 : 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, rotate: index % 2 === 0 ? -1 : 1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 text-left shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md transition-shadow duration-500 hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      aria-label={`Открыть досье: ${member.name}`}
    >
      {/* glow */}
      <div
        aria-hidden
        className={`absolute -inset-10 bg-gradient-to-br ${member.gradient} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-30`}
      />
      <div className="relative overflow-hidden rounded-[1.6rem]">
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        {member.role && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur">
            <Sparkles className="h-3 w-3" /> {member.role}
          </span>
        )}
        {member.videos && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
            <Play className="h-3 w-3 fill-current" /> видео
          </span>
        )}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-display text-2xl font-bold leading-tight text-white drop-shadow">
            {member.name}
          </h3>
          <p className="mt-0.5 truncate text-sm text-white/75">aka {member.aka.join(" · ")}</p>
        </div>
      </div>
      <div className="relative flex flex-wrap gap-1.5 px-2 pb-2 pt-3">
        {member.tags.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
          >
            {t}
          </span>
        ))}
        <span
          className="ml-auto self-center text-xs font-semibold text-white/60 transition-colors group-hover:text-white"
        >
          досье →
        </span>
      </div>
    </motion.button>
  );
}
