import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ExternalLink, MessageCircle, Users } from "lucide-react";
import MemberCard from "@/components/MemberCard";
import MemberModal from "@/components/MemberModal";
import Marquee from "@/components/Marquee";
import { DISCORD_ICON, DISCORD_URL, GITHUB_OLD_URL, MEMBERS, type Member } from "@/data/team";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const [selected, setSelected] = useState<Member | null>(null);
  const selectedIndex = selected ? MEMBERS.findIndex((m) => m.id === selected.id) : undefined;
  const reduceMotion = useReducedMotion();
  const owners = MEMBERS.filter((m) => m.role?.includes("Sentimental"));

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0a0a0a] text-white antialiased">
      {/* subtle grey texture / glow */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_50%_-10%,rgba(182,243,74,0.09),transparent_60%),radial-gradient(800px_600px_at_100%_100%,rgba(255,255,255,0.04),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      {/* HEADER */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[70] border-b border-neutral-800/80 bg-black/80 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <img src={DISCORD_ICON} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-neutral-700" />
            <span className="font-display text-sm font-black tracking-wide">
              SENTIMENTAL <span className="text-lime-300">SQUAD</span>
            </span>
          </a>
          <nav className="flex items-center gap-2" aria-label="Навигация">
            <a
              href="#roster"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-neutral-300 transition hover:bg-neutral-800 hover:text-white sm:block"
            >
              Состав
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-sm font-black text-black transition hover:bg-lime-300"
            >
              <MessageCircle className="h-4 w-4" /> Discord
            </a>
          </nav>
        </div>
      </motion.header>

      {/* HERO */}
      <section id="top" className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-32 text-center sm:px-6 sm:pt-40">
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-neutral-300"
        >
          <span className="h-2 w-2 rounded-full bg-lime-400" /> Состав команды · {MEMBERS.length} участников
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="font-display mt-6 text-[13vw] font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
        >
          SENTIMENTAL
          <span className="mt-2 block text-lime-300">SQUAD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
        >
          Официальный состав команды. Изучи ники, возраст и роли каждого участника —
          клик по карточке открывает досье.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#roster"
            className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-7 py-3.5 text-base font-black text-black transition hover:bg-lime-300"
          >
            <Users className="h-5 w-5" /> Смотреть состав <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-neutral-900 px-7 py-3.5 text-base font-bold text-white transition hover:border-lime-400 hover:text-lime-300"
          >
            <img src={DISCORD_ICON} alt="" className="h-5 w-5 rounded-full object-cover" /> Discord команды
          </a>
        </motion.div>

        {/* all avatars strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className="mx-auto mt-14 max-w-3xl"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {MEMBERS.map((m, i) => (
              <motion.button
                key={m.id}
                type="button"
                onClick={() => setSelected(m)}
                aria-label={`Открыть досье: ${m.name} (${m.nick})`}
                className="group flex flex-col items-center gap-2"
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 3.5 + (i % 4) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                whileHover={{ scale: 1.08 }}
              >
                <img
                  src={m.icon}
                  alt=""
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-neutral-700 transition group-hover:ring-lime-400 sm:h-16 sm:w-16"
                />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400 group-hover:text-lime-300">
                  {m.nick}
                </span>
              </motion.button>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-mono text-sm text-neutral-500">
            <span>
              <span className="font-black text-lime-300">{MEMBERS.length}</span> участников
            </span>
            <span>
              <span className="font-black text-lime-300">{owners.length}</span> 0wner-а
            </span>
            <span>
              <span className="font-black text-lime-300">{MEMBERS.filter((m) => m.age).length}</span> с указанным возрастом
            </span>
          </div>
        </motion.div>
      </section>

      <div className="relative z-10">
        <Marquee />
      </div>

      {/* ROSTER */}
      <section id="roster" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-lime-300">
              Roster
            </span>
            <h2 className="font-display mt-2 text-4xl font-black text-white sm:text-5xl">Состав команды</h2>
            <p className="mt-3 max-w-xl text-neutral-400">
              Одиннадцать игроков: ники, имена, возраст и роли. Нажми на карточку, чтобы увидеть полное досье.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 px-5 py-4 text-center">
            <p className="font-display text-2xl font-black text-lime-300">{MEMBERS.length}</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">игроков</p>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MEMBERS.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} onOpen={setSelected} />
          ))}
        </div>
      </section>

      {/* OWNERS strip */}
      <section className="relative z-10 border-y border-neutral-800 bg-neutral-950">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
          {[
            { k: "0wner Sentimental", v: "Андрюха · Некит", d: "Владельцы команды: 0lyx и Rashik." },
            { k: "Discord", v: "discord.gg/zHy6fkqtU", d: "Основной канал команды — заходи в голосовые." },
            { k: "Источник", v: "GitHub · Sentimentall", d: "Актуальный состав и ники взяты из обновлённого репозитория." },
          ].map((x, i) => (
            <motion.div
              key={x.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-lime-300">{x.k}</p>
              <p className="font-display mt-2 text-xl font-extrabold text-white">{x.v}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{x.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINALE */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <img src={DISCORD_ICON} alt="Discord" className="mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-neutral-700" />
          <h2 className="font-display mt-7 text-4xl font-black leading-tight sm:text-5xl">
            Команда на связи <span className="text-lime-300">в Discord</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">
            Хочешь познакомиться с составом лично? Заходи на сервер — там все одиннадцать.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-8 py-4 text-base font-black text-black transition hover:bg-lime-300"
            >
              <MessageCircle className="h-5 w-5" /> Открыть Discord
            </a>
            <a
              href={GITHUB_OLD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-neutral-900 px-8 py-4 text-base font-bold text-white transition hover:border-lime-400 hover:text-lime-300"
            >
              Репозиторий Sentimentall <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-neutral-800 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 text-center text-sm text-neutral-500">
          <span className="font-display font-black tracking-wide text-neutral-300">
            SENTIMENTAL <span className="text-lime-300">SQUAD</span>
          </span>
          <span>Официальный состав команды · данные из репозитория Sentimentall</span>
        </div>
      </footer>

      <MemberModal member={selected} index={selectedIndex} onClose={() => setSelected(null)} />
    </div>
  );
}
