import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";
import type { Member } from "@/data/team";

type Props = {
  member: Member | null;
  index?: number;
  onClose: () => void;
};

export default function MemberModal({ member, index, onClose }: Props) {
  useEffect(() => {
    if (!member) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [member, onClose]);

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Карточка участника ${member.name}`}
        >
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-neutral-700 bg-neutral-950 shadow-2xl sm:rounded-3xl"
          >
            <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-lime-400" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть карточку"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-white ring-1 ring-neutral-700 transition hover:rotate-90 hover:bg-neutral-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 pt-8 sm:p-8">
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:gap-7">
                <motion.img
                  src={member.icon}
                  alt={member.name}
                  className="h-40 w-40 shrink-0 rounded-full object-cover shadow-[0_0_0_3px_#262626,0_0_40px_rgba(163,230,53,0.25)]"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.05 }}
                />
                <div className="mt-5 sm:mt-1">
                  {typeof index === "number" && (
                    <AnimatedText trigger="load" delay={0.05} className="font-mono text-sm font-bold tracking-[0.3em] text-lime-300">
                      № {String(index + 1).padStart(2, "0")}
                    </AnimatedText>
                  )}
                  <AnimatedText trigger="load" as="h3" delay={0.1} className="font-display mt-1 block text-3xl font-black leading-none text-white sm:text-4xl">
                    {member.nick}
                  </AnimatedText>
                  <AnimatedText trigger="load" as="p" delay={0.16} className="mt-2 block text-base font-semibold text-neutral-300">{member.name}</AnimatedText>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                    {member.role && (
                      <span className="rounded-full bg-lime-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-black">
                        {member.role}
                      </span>
                    )}
                  </div>
                  <AnimatedText trigger="load" as="p" delay={0.22} className="mt-3 block text-sm text-neutral-500">
                    aka {member.aka.join(" · ")}
                  </AnimatedText>
                </div>
              </div>

              <ul className="mt-7 space-y-2.5 rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
                {member.bio.map((line, i) => (
                  <motion.li
                    key={`${member.id}-${i}`}
                    initial={{ opacity: 0, x: -16, y: 6 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-neutral-200"
                  >
                    <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400" />
                    <AnimatedText trigger="load" delay={0.15 + i * 0.09}>{line}</AnimatedText>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {member.tags.map((t, i) => (
                  <motion.span
                    key={`${member.id}-tag-${t}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.06 }}
                    className="rounded-full bg-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-200 ring-1 ring-neutral-700"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
