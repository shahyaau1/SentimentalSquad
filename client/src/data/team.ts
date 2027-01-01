export type Member = {
  id: string;
  name: string;
  aka: string[];
  role?: string;
  photo: string;
  photoAlt?: string;
  bio: string;
  tags: string[];
  gradient: string; // tailwind gradient classes for glow / accents
  accent: string; // hex for chips & glow
  videos?: string[];
  link?: { label: string; href: string };
};

export const MEMBERS: Member[] = [
  {
    id: "andryuha",
    name: "Андрюха",
    aka: ["0lyx", "0neLoveInMyHeart", "NightCortel", "KsyushaTorpeda"],
    role: "0wner Sentimental",
    photo: "/team/andryuha.jpg",
    bio: "Основатель и душа команды. БАН нахуй — это не угроза, это приветствие. Убийца егеря и трусов твоей мамы, гроза соседки по комнате. Стоп, мне не приятно!",
    tags: ["0wner", "БАН нахуй", "4sv", "убийца егеря"],
    gradient: "from-rose-500 via-orange-400 to-amber-300",
    accent: "#fb7185",
    videos: ["/team/video/andryuha.mp4"],
  },
  {
    id: "nekit",
    name: "Некит",
    aka: ["hardcode", "KatyaMinet"],
    role: "0wner Sentimental",
    photo: "/team/nekit.jpg",
    photoAlt: "/team/nekit-2.jpg",
    bio: "Второй владелец и фантомный дефер. Выпил пива — и жизнь красива. Фарту масти, хуям по пасти: дефать фарму? Не спать 3 дня? Стержень имеется.",
    tags: ["0wner", "фантомный дефер", "стержень имеется", "3 дня без сна"],
    gradient: "from-violet-500 via-fuchsia-400 to-pink-400",
    accent: "#c084fc",
    videos: ["/team/video/nekit.mp4"],
  },
  {
    id: "albert",
    name: "Альберт",
    aka: ["ynero4ka", "yusayner", "0AlBrexT"],
    photo: "/team/albert.jpg",
    bio: "Миленький, мощный дефер и мастер вертух. Питается чешуйницами, пользователь MAX после поездки с таксистом. Девственник — но с характером.",
    tags: ["мощный дефер", "вибратор вертухи", "чешуйницы", "MAX"],
    gradient: "from-sky-400 via-cyan-300 to-teal-300",
    accent: "#38bdf8",
  },
  {
    id: "georgiy",
    name: "Георгий",
    aka: ["PylaHaBuleT", "Uto123", "GeorgyLobanov"],
    photo: "/team/georgiy.jpg",
    bio: "HTML & CSS / Python / Java — человек умелый и ИИ-монстр в одном лице. «ЧУВААААААК, Андрюха, заходи в ДС». Они меня не пройдут, даже если ад замёрзнет.",
    tags: ["html & css", "python / java", "ИИ-монстр", "человек умелый"],
    gradient: "from-emerald-400 via-lime-300 to-yellow-300",
    accent: "#34d399",
    videos: ["/team/video/bg-georgiy.mp4"],
  },
  {
    id: "bronik",
    name: "Броник",
    aka: ["brusik shop"],
    role: "0wner brusik shop",
    photo: "/team/bronik.jpg",
    photoAlt: "/team/bronik-2.jpg",
    bio: "Секс-контроль, фейс-контроль и топ-2 по куни. Бизнесмен: бухой привезёт дилдак с Китая. Diana raider, поставщик всего подряд.",
    tags: ["brusik shop", "бизнесмен", "фейс-контроль", "поставщик"],
    gradient: "from-amber-400 via-orange-400 to-red-400",
    accent: "#fbbf24",
    videos: ["/team/video/bg-bronik.mp4"],
    link: { label: "Brusik Shop — Telegram", href: "https://t.me/brusikshop" },
  },
  {
    id: "kirill",
    name: "Кирилл · Сказка",
    aka: ["k3strx", "SkazO4n1k", "narkopr1ton", "PussyDestroyer"],
    photo: "/team/kirill.jpg",
    bio: "Кирюша «Пися» — крутой пиздюк, сосед под столом и топ-1 PvP своего разума. Выебал Андрюху со счётом 100:1 — и это ещё мягко сказано.",
    tags: ["топ-1 PvP разума", "сосед под столом", "100:1"],
    gradient: "from-indigo-400 via-violet-400 to-purple-300",
    accent: "#818cf8",
  },
  {
    id: "maksim",
    name: "Максим",
    aka: ["0nb", "fleks_", "nefleks"],
    photo: "/team/maksim.jpg",
    photoAlt: "/team/maksim-2.png",
    bio: "Максимка: ебырь хонея, зетник и патриот. Не гей (подчёркнуто). Рыгает в микрофон — и это его фирменная фишка. Четыре видео — потому что одного мало.",
    tags: ["0nb", "патриот", "рыгает в микрофон", "не гей"],
    gradient: "from-blue-500 via-sky-400 to-cyan-300",
    accent: "#60a5fa",
    videos: [
      "/team/video/maksim1.mp4",
      "/team/video/maksim2.mp4",
      "/team/video/maksim3.mp4",
      "/team/video/maksim4.mp4",
    ],
  },
  {
    id: "mountain",
    name: "Mountain",
    aka: ["Vespecs", "llhhf"],
    photo: "/team/mountain.jpg",
    bio: "Малой — пробитый лобешник, Бармалей и сын Олуха. Любит получать баны на подшаре. Рабыня? Нет, легенда. Самая высокая вершина команды.",
    tags: ["Бармалей", "сын Олуха", "любит баны", "подшара"],
    gradient: "from-teal-400 via-emerald-300 to-green-300",
    accent: "#2dd4bf",
  },
];

export const DISCORD_URL = "https://discord.gg/jERSRXBs";
export const GITHUB_URL = "https://github.com/shahyaau1/Sentimental";
export const MUSIC_URL = "/team/beggin.mp3";
