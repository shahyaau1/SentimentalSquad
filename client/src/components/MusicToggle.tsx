import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";
import { MUSIC_URL } from "@/data/team";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;
    const onEnd = () => setPlaying(false);
    audio.addEventListener("ended", onEnd);
    return () => {
      audio.pause();
      audio.removeEventListener("ended", onEnd);
      audioRef.current = null;
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-pressed={playing}
      aria-label={playing ? "Выключить музыку команды" : "Включить музыку команды — Madcon, Beggin'"}
      className={`fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full shadow-[0_15px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur transition-colors ${
        playing
          ? "bg-gradient-to-br from-rose-400 to-orange-400 text-white"
          : "bg-white/15 text-white ring-1 ring-white/30 hover:bg-white/25"
      }`}
    >
      {playing ? <Pause className="h-6 w-6" /> : <Music className="h-6 w-6" />}
      {playing && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-rose-400/40" aria-hidden />
      )}
      <span className="sr-only">Madcon — Beggin' · гимн команды со старого сайта</span>
    </motion.button>
  );
}
