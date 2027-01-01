export type Member = {
  id: string;
  /** основной игровой ник */
  nick: string;
  /** имя / отображаемое имя */
  name: string;
  /** все остальные ники */
  aka: string[];
  age?: number;
  role?: string;
  icon: string;
  /** смягчённое описание из нового репозитория */
  bio: string;
  tags: string[];
  link?: { label: string; href: string };
};

const DEFAULT_ICON = "/team/icons/default-avatar.jpg";

export const MEMBERS: Member[] = [
  {
    id: "olyx",
    nick: "0lyx",
    name: "Андрюха · Олух",
    aka: ["0lyx", "0neLoveInMyHeart", "KsyushaTorpeda"],
    age: 18,
    role: "0wner Sentimental",
    icon: "/team/icons/olyx-andryuha.jpg",
    bio: "Владелец команды. Фирменное приветствие — «БАН нахуй». Любит худых, ебёт любых: 9 см — больше только в кино. Убийца егеря и трусов твоей мамы, ёбырь твоей соседки по комнате. Стоп, мне не приятно!",
    tags: ["0wner", "БАН нахуй", "4sv", "убийца егеря"],
  },
  {
    id: "rashik",
    nick: "Rashik",
    name: "Некит",
    aka: ["hardcode", "KatyaMinet"],
    age: 19,
    role: "0wner Sentimental",
    icon: "/team/icons/nekit.jpg",
    bio: "Второй владелец команды. Выпил пива — и жизнь красива. Фарту масти, хуям по пасти: дефать фарму? Не спать 3 дня? ЗА НЕХУЙ. Фантомный дефер, стержень имеется.",
    tags: ["0wner", "фантомный дефер", "стержень имеется", "3 дня без сна"],
  },
  {
    id: "mountain",
    nick: "mountain",
    name: "Андрюша · Малой",
    aka: ["Vespecs", "llhhf"],
    age: 16,
    icon: "/team/icons/andryusha-mountain.jpg",
    bio: "Пробитый лобешник, Бармалей и сын Олуха. Любит получать баны на подшаре. Рабыня? Нет — просто на подшаре.",
    tags: ["Бармалей", "сын Олуха", "любит баны", "подшара"],
  },
  {
    id: "volf1x",
    nick: "volf1x",
    name: "Вулфикс",
    aka: ["Вулфикс"],
    icon: DEFAULT_ICON,
    bio: "Новый участник состава. Иконка пока стандартная — как появится своя, поставим её сюда.",
    tags: ["новичок состава"],
  },
  {
    id: "yusayner",
    nick: "Yusayner",
    name: "Альберт · Юса",
    aka: ["ynero4ka", "yusayner", "0AlBrexT"],
    age: 16,
    icon: "/team/icons/yusa-albert.jpg",
    bio: "Пиздюк миленький, девственник мощный, дефер вибратор вертухи. Питается чешуйницами, смерть в нищите. Пользователь MAX после поездки с таксистом.",
    tags: ["мощный дефер", "вертухи", "чешуйницы", "MAX"],
  },
  {
    id: "brusik",
    nick: "brusik",
    name: "Броник",
    aka: ["brusik shop"],
    age: 18,
    role: "0wner brusik shop",
    icon: "/team/icons/bronik-brusik.jpg",
    bio: "Секс-контроль и бизнес-мен. Топ-2 по куни, фейс-контроль на входе. Diana raider, поставщик: бухой привезёт дилдак с Китая.",
    tags: ["brusik shop", "бизнес-мен", "фейс-контроль", "поставщик"],
    link: { label: "Brusik Shop — Telegram", href: "https://t.me/brusikshop" },
  },
  {
    id: "0nb",
    nick: "0nb",
    name: "Максимус · Максим",
    aka: ["0nb", "fleks_", "nefleks"],
    age: 18,
    icon: "/team/icons/maksimus.jpg",
    bio: "Ебырь хонея, зетник и патриот. Не гей — подчёркнуто. Рыгает в микрофон: фирменная фишка, которую знают все.",
    tags: ["0nb", "патриот", "не гей"],
  },
  {
    id: "skazka",
    nick: "skazka",
    name: "Кирилл · Сказка",
    aka: ["k3strx", "SkazO4n1k", "narkopr1ton", "PussyDestroyer"],
    age: 18,
    icon: "/team/icons/skazka-kirill.jpg",
    bio: "Кирюша «Пися» — крутой пиздюк, сосед под столом и топ-1 PvP своего разума. Выебал Андрюху со счётом 100:1.",
    tags: ["топ-1 PvP разума", "сосед под столом", "100:1"],
  },
  {
    id: "kondelaka",
    nick: "Kondelaka",
    name: "Канделака · Санек",
    aka: ["Санек"],
    age: 19,
    icon: "/team/icons/kandelaka.jpg",
    bio: "Если легенду забыли — значит, он не был легендой. Имбуля, фарма редстоун-машин, 120 кг монстр, кошмар вертухи.",
    tags: ["легенда", "редстоун-машины", "120 кг", "кошмар вертухи"],
  },
  {
    id: "rash",
    nick: "Раш",
    name: "Раш",
    aka: ["Раш"],
    icon: DEFAULT_ICON,
    bio: "Новый участник состава. Иконка пока стандартная — как появится своя, поставим её сюда.",
    tags: ["новичок состава"],
  },
  {
    id: "uto",
    nick: "uto",
    name: "Георгий · Уто",
    aka: ["PylaHaBuleT", "Uto123", "GeorgyLobanov"],
    age: 16,
    icon: "/team/icons/uto-georgiy.jpg",
    bio: "HTML & CSS / Python / Java — турничек, ИИ-монстр и человек умелый. «ЧУВАААААААК, Андрюха, заходи в ДС». Final boss of muscle up: они меня не пройдут.",
    tags: ["html & css", "python / java", "ИИ-монстр", "человек умелый"],
  },
];

export const DISCORD_URL = "https://discord.gg/zHy6fkqtU";
export const GITHUB_OLD_URL = "https://github.com/shahyaau1/Sentimentall";
export const DISCORD_ICON = "/team/icons/discord.png";
