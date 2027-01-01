export type Member = {
  id: string;
  /** основной игровой ник */
  nick: string;
  /** имя / отображаемое имя */
  name: string;
  /** все остальные ники */
  aka: string[];
  role?: string;
  icon: string;
  /** описание: каждая фраза — отдельная строка в досье */
  bio: string[];
  tags: string[];
};

const DEFAULT_ICON = "/team/icons/default-avatar.jpg";

export const MEMBERS: Member[] = [
  {
    id: "olyx",
    nick: "0lyx",
    name: "Андрюха",
    aka: ["0lyx", "0neLoveInMyHeart", "KsyushaTorpeda"],
    icon: "/team/icons/olyx-andryuha.jpg",
    bio: [
      "Фирменное приветствие — «БАН нахуй».",
      "Любит худых, ебёт любых: 9 см — больше только в кино.",
      "Убийца егеря и трусов твоей мамы.",
      "Ёбырь твоей соседки по комнате.",
      "Стоп, мне не приятно!",
    ],
    tags: ["БАН нахуй", "4sv", "убийца егеря"],
  },
  {
    id: "rashik",
    nick: "Rashik",
    name: "Некит",
    aka: ["hardcode", "KatyaMinet"],
    icon: "/team/icons/nekit.jpg",
    bio: [
      "Выпил пива — и жизнь красива.",
      "Фарту масти, хуям по пасти.",
      "Дефать фарму? Не спать 3 дня? ЗА НЕХУЙ.",
      "Фантомный дефер, стержень имеется.",
    ],
    tags: ["фантомный дефер", "стержень имеется", "3 дня без сна"],
  },
  {
    id: "mountain",
    nick: "Mountain",
    name: "Андрюша",
    aka: ["Ra1sag"],
    icon: "/team/icons/andryusha-mountain.jpg",
    bio: [
      "Пробитый лобешник",
      "Сын Олуха",
      "Любит получать баны",
      "На подшаре",
      "Рабыня?",
    ],
    tags: ["сын Олуха", "любит баны", "подшара"],
  },
  {
    id: "volf1x",
    nick: "volf1x",
    name: "Макс",
    aka: ["volf1x"],
    icon: DEFAULT_ICON,
    bio: [
      "Я ничто",
      "admin CrazyFamily",
      "ебырь FEIN/NIGHTFAMILY",
    ],
    tags: ["CrazyFamily", "FEIN", "NIGHTFAMILY"],
  },
  {
    id: "yusayner",
    nick: "Yusayner",
    name: "Альберт · Юса",
    aka: ["ynero4ka", "yusayner", "0AlBrexT"],
    icon: "/team/icons/yusa-albert.jpg",
    bio: [
      "миленький девственник",
      "мощный дефек",
      "вибратор вертухи",
      "питается чешуйницами",
      "смерть в нищите",
      "пользователь MAX",
      "после ебли с таксистом",
    ],
    tags: ["мощный дефер", "вертухи", "чешуйницы", "MAX"],
  },
  {
    id: "brusik",
    nick: "brusik",
    name: "Броник",
    aka: ["Броник"],
    icon: "/team/icons/bronik-brusik.jpg",
    bio: [
      "Секс-контроль и бизнес-мен.",
      "Топ-2 по куни, фейс-контроль на входе.",
      "Diana raider, поставщик.",
      "Бухой привезёт дилдак с Китая.",
    ],
    tags: ["бизнес-мен", "фейс-контроль", "поставщик"],
  },
  {
    id: "0nb",
    nick: "0nb",
    name: "Максимус",
    aka: ["0nb", "fleks_", "nefleks"],
    icon: "/team/icons/maksimus.jpg",
    bio: [
      "Ебырь хонея",
      "Не гей",
      "Крутой пацык",
      "Амбассадор MAX",
    ],
    tags: ["0nb", "не гей", "MAX"],
  },
  {
    id: "skazka",
    nick: "skazka",
    name: "Кирилл",
    aka: ["k3strx", "SkazO4n1k", "narkopr1ton", "PussyDestroyer"],
    icon: "/team/icons/skazka-kirill.jpg",
    bio: [
      "Кирюша пися",
      "Топ-1 PvP своего разума.",
      "Выебал Андрюху со счётом 100:1.",
    ],
    tags: ["топ-1 PvP разума", "сосед под столом", "100:1"],
  },
  {
    id: "kondelaka",
    nick: "kondelaka",
    name: "Саша",
    aka: ["kondelaka"],
    icon: "/team/icons/kandelaka.jpg",
    bio: [
      "Если легенду забыли — значит, он не был легендой.",
      "Имбуля",
      "120 кг монстр",
      "кошмар вертухи",
      "редстоун машина",
    ],
    tags: ["легенда", "120 кг", "кошмар вертухи", "редстоун машина"],
  },
  {
    id: "rash",
    nick: "Рашик",
    name: "Артём",
    aka: ["rash", "Rash358", "Dark1pulse"],
    icon: "/team/icons/rash.jpg",
    bio: [
      "Светлая лошадка",
      "дамский угодник",
      "заместитель помощника",
      "экий anime boy",
      "сын Наруто",
    ],
    tags: ["светлая лошадка", "дамский угодник", "сын Наруто"],
  },
  {
    id: "uto",
    nick: "uto",
    name: "Георгий",
    aka: ["PylaHaBuleT", "Uto123", "GeorgyLobanov"],
    icon: "/team/icons/uto-georgiy.jpg",
    bio: [
      "Турникмен",
      "65кг ярости",
      "Натурал",
      "Final boss of muscle up",
      "зал 24/7",
      "человек умелый",
      "ИИ монстр",
    ],
    tags: ["турникмен", "muscle up", "ИИ монстр"],
  },
];

export const DISCORD_URL = "https://discord.gg/8D2KASUz9";
export const DISCORD_ICON = "/team/icons/discord.png";
