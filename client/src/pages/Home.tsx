import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDown,
  ChevronDown,
  Crown,
  Github,
  Heart,
  MessageCircle,
  Music,
  Play,
  Users,
} from "lucide-react";
import MemberCard from "@/components/MemberCard";
import MemberModal from "@/components/MemberModal";
import Marquee from "@/components/Marquee";
import MusicToggle from "@/components/MusicToggle";
import { DISCORD_URL, GITHUB_URL, MEMBERS, type Member } from "@/data/team";

const EASE = [0.22, 1, 0.36, 1] as const;

function SectionTitle({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="font-display text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
        {kicker}
      </span>
      <h2 className="font-display mt-3 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-white/65">{sub}</p>}
    </motion.div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState<Member | null>(null);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.12]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // mouse glow (desktop delight, disabled for reduced motion)
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const glowX = useSpring(mx, { stiffness: 60, damping: 20 });
  const glowY = useSpring(my, { stiffness: 60, damping: 20 });

  const maksim = MEMBERS.find((m) => m.id === "maksim")!;

  return (
    <div
      className="relative min-h-screen overflow-x-clip bg-[#120b26] text-white antialiased"
      onMouseMove={(e) => {
        if (reduceMotion) return;
        mx.set(e.clientX - 300);
        my.set(e.clientY - 300);
      }}
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_20%_-10%,rgba(244,114,182,0.25),transparent_60%),radial-gradient(1000px_700px_at_90%_10%,rgba(251,191,36,0.16),transparent_55%),radial-gradient(900px_800px_at_50%_110%,rgba(129,140,248,0.22),transparent_60%),linear-gradient(180deg,#1b1038_0%,#120b26_45%,#0d0819_100%)]" />
        {!reduceMotion && (
          <motion.div
            style={{ x: glowX, y: glowY }}
            className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-fuchsia-400/10 blur-3xl"
          />
        )}
      </div>

      {/* header */}
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[70]"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3 rounded-full bg-black/30 py-1.5 pl-1.5 pr-4 backdrop-blur-md ring-1 ring-white/15">
            <img src="/team/mountain.jpg" alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-amber-300/70" />
            <span className="font-display text-sm font-extrabold tracking-wide">
              SENTIMENTAL <span className="text-amber-300">SQUAD</span>
            </span>
          </a>
          <nav className="hidden items-center gap-1 rounded-full bg-black/30 p-1.5 backdrop-blur-md ring-1 ring-white/15 md:flex" aria-label="Разделы страницы">
            {[
              ["Команда", "#team"],
              ["Атмосфера", "#vibe"],
              ["Архив", "#archive"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                {label}
              </a>
            ))}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400 px-4 py-2 text-sm font-bold text-white shadow transition hover:scale-[1.04]"
            >
              <MessageCircle className="h-4 w-4" /> Discord
            </a>
          </nav>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400 px-4 py-2.5 text-sm font-bold text-white shadow md:hidden"
          >
            <MessageCircle className="h-4 w-4" /> Discord
          </a>
        </div>
      </motion.header>

      {/* HERO */}
      <section id="top" ref={heroRef} className="relative z-10 overflow-hidden">
        <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0" aria-hidden>
          <img src="/team/hero.jpg" alt="" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120b26]/60 via-[#120b26]/35 to-[#120b26]" />
        </motion.div>

        {/* floating member bubbles (desktop) */}
        {!reduceMotion &&
          MEMBERS.slice(0, 6).map((m, i) => {
            const pos = [
              "left-[6%] top-[24%]",
              "right-[7%] top-[22%]",
              "left-[12%] bottom-[20%]",
              "right-[13%] bottom-[24%]",
              "left-[3%] top-[52%]",
              "right-[3%] top-[54%]",
            ][i];
            return (
              <motion.button
                key={m.id}
                type="button"
                onClick={() => setSelected(m)}
                aria-label={`Открыть досье: ${m.name}`}
                className={`absolute z-10 hidden lg:block ${pos}`}
                animate={{ y: [0, -14, 0], rotate: [0, i % 2 ? 3 : -3, 0] }}
                transition={{ duration: 5 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                whileHover={{ scale: 1.18, rotate: 0 }}
              >
                <img
                  src={m.photo}
                  alt=""
                  className="h-24 w-24 rounded-full object-cover shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] ring-4 ring-white/25"
                />
                <span className="font-display mt-2 block text-center text-xs font-bold text-white/90 drop-shadow">
                  {m.name.split(" ")[0]}
                </span>
              </motion.button>
            );
          })}

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto flex min-h-[100dvh] max-w-4xl flex-col items-center justify-center px-5 pb-24 pt-32 text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-amber-200 ring-1 ring-white/20 backdrop-blur"
          >
            <Heart className="h-3.5 w-3.5 fill-current text-rose-400" /> Clan · Friends · с 2025
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="font-display mt-6 text-[13vw] font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            SENTI
            <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-400 bg-clip-text text-transparent">
              MENTAL
            </span>
            <span className="mt-1 block text-[0.55em] font-extrabold tracking-[0.35em] text-white/90">
              SQUAD
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Восемь человек, один вайб и бесконечные мемы. Заходи познакомиться с командой —
            нажми на карточку, и она расскажет о себе всё (почти всё).
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#team"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-rose-400 px-7 py-3.5 text-base font-extrabold text-[#2a1030] shadow-[0_20px_50px_-12px_rgba(251,191,36,0.6)] transition hover:scale-[1.04]"
            >
              <Users className="h-5 w-5" /> Знакомиться с командой
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/12 px-7 py-3.5 text-base font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:scale-[1.04] hover:bg-white/20"
            >
              <MessageCircle className="h-5 w-5" /> Наш Discord
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 flex items-center gap-2 text-sm text-white/55"
          >
            <Music className="h-4 w-4 text-amber-300" />
            внизу справа — кнопка с гимном команды: Madcon «Beggin'»
          </motion.div>
        </motion.div>

        <motion.a
          href="#team"
          aria-label="Прокрутить к команде"
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60"
          animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-8 w-8" />
        </motion.a>
      </section>

      <div className="relative z-10">
        <Marquee />
      </div>

      {/* TEAM */}
      <section id="team" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="The Squad"
          title={
            <>
              Наша <span className="bg-gradient-to-r from-amber-300 to-rose-400 bg-clip-text text-transparent">команда</span>
            </>
          }
          sub="Каждый — легенда по-своему. Нажми на карточку, чтобы открыть досье с никами, тегами и видео из архива."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MEMBERS.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} onOpen={setSelected} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-white/50"
        >
          <Crown className="h-4 w-4 text-amber-300" />
          0wner-ы команды: Андрюха и Некит · у Броника свой brusik shop
        </motion.p>
      </section>

      {/* VIBE */}
      <section id="vibe" className="relative z-10 scroll-mt-24 overflow-hidden py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionTitle
            kicker="Vibe check"
            title={
              <>
                Атмосфера, в которой{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                  хочется остаться
                </span>
              </>
            }
            sub="Старый сайт команды жил на этих фонах — мы собрали их в одну тёплую подборку. Листай, смотри, вспоминай."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { src: "/team/bg1.jpg", alt: "Фон из старого сайта команды", label: "ностальгия", cls: "md:translate-y-6" },
              { src: "/team/hero.jpg", alt: "Главный фон старого сайта", label: "золотой час", cls: "" },
              { src: "/team/bg8.jpg", alt: "Атмосферный фон команды", label: "вечерний вайб", cls: "md:translate-y-6" },
            ].map((p, i) => (
              <motion.figure
                key={p.src}
                initial={{ opacity: 0, y: 50, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                whileHover={{ scale: 1.03, rotate: i === 1 ? 0 : i === 0 ? -1 : 1 }}
                className={`group relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15 ${p.cls}`}
              >
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <figcaption className="font-display absolute bottom-4 left-5 text-sm font-bold uppercase tracking-[0.25em] text-white/90">
                  {p.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mx-auto mt-20 max-w-3xl text-center"
          >
            <p className="font-display text-2xl font-bold leading-snug text-white/90 sm:text-3xl">
              «Они меня не пройдут, даже если ад замёрзнет»
            </p>
            <cite className="mt-3 block text-sm not-italic text-white/50">— Георгий, девиз команды</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* ARCHIVE / MAKSIM VIDEOS */}
      <section id="archive" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="Из архива"
          title={
            <>
              Видео, которые{" "}
              <span className="bg-gradient-to-r from-sky-300 to-cyan-300 bg-clip-text text-transparent">нельзя забыть</span>
            </>
          }
          sub="У Максима их целых четыре — потому что одного мало. Плюс клипы Андрюхи и Некита из их досье."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(maksim.videos ?? []).map((v, i) => (
            <motion.figure
              key={v}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[1.6rem] bg-black shadow-xl ring-1 ring-white/15"
            >
              <video
                src={v}
                controls
                playsInline
                preload="metadata"
                className="aspect-[4/5] w-full object-cover sm:aspect-square"
                aria-label={`Видео Максима, часть ${i + 1}`}
              />
              <figcaption className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                <Play className="h-3 w-3 fill-current" /> Максим · #{i + 1}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-10 text-center"
        >
          <button
            type="button"
            onClick={() => setSelected(maksim)}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur transition hover:scale-[1.04] hover:bg-white/20"
          >
            Открыть досье Максима →
          </button>
        </motion.div>
      </section>

      {/* FINALE */}
      <section className="relative z-10 overflow-hidden py-28">
        <div aria-hidden className="absolute inset-0">
          <img src="/team/bg4.jpg" alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120b26] via-transparent to-[#0d0819]" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto max-w-3xl px-5 text-center"
        >
          <div className="mb-8 flex justify-center -space-x-4">
            {MEMBERS.slice(0, 5).map((m, i) => (
              <motion.img
                key={m.id}
                src={m.photo}
                alt=""
                loading="lazy"
                className="h-16 w-16 rounded-full object-cover ring-4 ring-[#1b1038] shadow-xl"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              />
            ))}
          </div>
          <h2 className="font-display text-4xl font-black leading-tight sm:text-5xl">
            Заходи в гости —{" "}
            <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-400 bg-clip-text text-transparent">
              у нас тепло
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Команда живёт в Discord: мемы, игры, разговоры до утра и те самые «заходи в дс» от Георгия.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400 px-8 py-4 text-base font-extrabold text-white shadow-[0_20px_50px_-12px_rgba(192,132,252,0.7)] transition hover:scale-[1.05]"
            >
              <MessageCircle className="h-5 w-5" /> Войти в Discord
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-8 py-4 text-base font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:scale-[1.05] hover:bg-white/20"
            >
              <Github className="h-5 w-5" /> Старый сайт на GitHub
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-center text-sm text-white/45">
          <span className="font-display font-bold tracking-wide text-white/70">
            SENTIMENTAL SQUAD <Heart className="inline h-3.5 w-3.5 fill-current text-rose-400" />
          </span>
          <span>
            Сделано с любовью по мотивам старого сайта команды · Музыка: Madcon — «Beggin'» ·
            мемы участников сохранены в досье
          </span>
        </div>
      </footer>

      <MemberModal member={selected} onClose={() => setSelected(null)} />
      <MusicToggle />
    </div>
  );
}
