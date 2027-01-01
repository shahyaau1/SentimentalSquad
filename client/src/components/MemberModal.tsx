import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Sparkles, X } from "lucide-react";
import type { Member } from "@/data/team";

type Props = {
  member: Member | null;
  onClose: () => void;
};

export default function MemberModal({ member, onClose }: Props) {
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
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Досье участника ${member.name}`}
        >
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] border border-white/15 bg-[#17102e]/95 shadow-2xl sm:rounded-[2rem]"
          >
            <div
              aria-hidden
              className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-br ${member.gradient} opacity-25 blur-2xl`}
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть досье"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:rotate-90 hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative grid gap-6 p-6 sm:grid-cols-[260px_1fr] sm:p-8">
              <div>
                <motion.img
                  src={member.photo}
                  alt={member.name}
                  className="aspect-square w-full rounded-[1.5rem] object-cover shadow-xl"
                  initial={{ rotate: -3, scale: 0.94 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.08 }}
                />
                {member.photoAlt && (
                  <img
                    src={member.photoAlt}
                    alt={`${member.name} — ещё фото`}
                    className="mt-3 aspect-square w-full rounded-[1.5rem] object-cover opacity-90 shadow-lg"
                    loading="lazy"
                  />
                )}
              </div>

              <div>
                {member.role && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
                    <Sparkles className="h-3.5 w-3.5" /> {member.role}
                  </span>
                )}
                <h3 className="font-display mt-3 text-4xl font-extrabold leading-none text-white">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-white/60">
                  aka {member.aka.join(" · ")}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/85">{member.bio}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {member.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {member.link && (
                  <a
                    href={member.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-2.5 text-sm font-bold text-black shadow-lg transition hover:scale-[1.03]"
                  >
                    {member.link.label} <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {member.videos && member.videos.length > 0 && (
              <div className="relative px-6 pb-8 sm:px-8">
                <h4 className="font-display mb-3 text-sm font-bold uppercase tracking-widest text-white/60">
                  Видео из архива команды
                </h4>
                <div
                  className={`grid gap-3 ${member.videos.length > 1 ? "sm:grid-cols-2" : ""}`}
                >
                  {member.videos.map((v, i) => (
                    <video
                      key={v}
                      src={v}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full rounded-2xl bg-black shadow-lg"
                      aria-label={`Видео участника ${member.name}, часть ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
