export type Lang = "ko" | "en" | "uz";

export const LANGS: Lang[] = ["ko", "en", "uz"];

type Copy = Record<Lang, string>;

export type StudioCard = {
  id: string;
  tone: string;
  ink: string;
  kicker: Copy;
  title: Copy;
  body: Copy;
  meta: Copy;
  href?: string;
};

export const ui = {
  ko: {
    nav: [
      { id: "work", label: "작업" },
      { id: "now", label: "현재" },
      { id: "path", label: "경력" },
      { id: "stack", label: "기술" },
    ],
    search: "검색",
    open: "프로젝트 가능",
    contact: "연락",
    heroA: "풀스택",
    heroB: "엔지니어",
    eyebrow: "서울 · D-10 · 한국어 5단계",
    next: "다음 카드",
    reset: "처음으로",
    visit: "열기",
  },
  en: {
    nav: [
      { id: "work", label: "Work" },
      { id: "now", label: "Now" },
      { id: "path", label: "Path" },
      { id: "stack", label: "Stack" },
    ],
    search: "Search",
    open: "Open for work",
    contact: "Contact",
    heroA: "Full-stack",
    heroB: "engineer",
    eyebrow: "Seoul · D-10 · Korean level 5",
    next: "Next card",
    reset: "Back to start",
    visit: "Open",
  },
  uz: {
    nav: [
      { id: "work", label: "Ish" },
      { id: "now", label: "Hozir" },
      { id: "path", label: "Yo'l" },
      { id: "stack", label: "Stack" },
    ],
    search: "Qidirish",
    open: "Ish uchun ochiq",
    contact: "Aloqa",
    heroA: "Full-stack",
    heroB: "muhandis",
    eyebrow: "Seul · D-10 · Koreys tili 5",
    next: "Keyingi karta",
    reset: "Boshiga",
    visit: "Ochish",
  },
} as const;

export const cards: StudioCard[] = [
  {
    id: "work",
    tone: "#2f6bff",
    ink: "#f4f7ff",
    kicker: { ko: "작업", en: "Work", uz: "Ish" },
    title: { ko: "Yusufjon", en: "Yusufjon", uz: "Yusufjon" },
    body: {
      ko: "공개 포트폴리오. 프론트와 백엔드를 한 제품으로 잇습니다.",
      en: "Public portfolio. Frontend and backend shipped as one product.",
      uz: "Ochiq portfolio. Frontend va backend bitta mahsulot.",
    },
    meta: { ko: "yusufjon.uz", en: "yusufjon.uz", uz: "yusufjon.uz" },
    href: "https://yusufjon.uz",
  },
  {
    id: "now",
    tone: "#1f8a4c",
    ink: "#f3fff6",
    kicker: { ko: "2025.07 — 현재", en: "2025.07 — now", uz: "2025.07 — hozir" },
    title: { ko: "프리랜서", en: "Freelance", uz: "Frilanser" },
    body: {
      ko: "풀스택으로 새 프로젝트를 맡습니다. 서울, D-10.",
      en: "Taking full-stack projects. Based in Seoul, D-10.",
      uz: "Full-stack loyihalar. Seul, D-10.",
    },
    meta: { ko: "가능", en: "Available", uz: "Ochiq" },
  },
  {
    id: "path",
    tone: "#f0b429",
    ink: "#1a1404",
    kicker: { ko: "2025.05 — 2025.07", en: "2025.05 — 2025.07", uz: "2025.05 — 2025.07" },
    title: { ko: "HumbleBee", en: "HumbleBee", uz: "HumbleBee" },
    body: {
      ko: "풀스택 개발자. 제품 기능과 API를 함께 만들었습니다.",
      en: "Full-stack developer. Shipped product features and APIs together.",
      uz: "Full-stack dasturchi. Mahsulot va API ni birga chiqargan.",
    },
    meta: { ko: "AI", en: "AI", uz: "AI" },
  },
  {
    id: "mit",
    tone: "#e23d3d",
    ink: "#fff5f5",
    kicker: { ko: "2024.01 — 2025.05", en: "2024.01 — 2025.05", uz: "2024.01 — 2025.05" },
    title: { ko: "MIT Academy", en: "MIT Academy", uz: "MIT Academy" },
    body: {
      ko: "미들 개발자. 웹 화면과 서버를 중간 책임으로 맡았습니다.",
      en: "Middle developer. Owned web UI and server work in the middle of the team.",
      uz: "Middle dasturchi. Veb va server qismini o'rtada olib borgan.",
    },
    meta: { ko: "미들", en: "Middle", uz: "Middle" },
  },
  {
    id: "stack",
    tone: "#7c5cff",
    ink: "#f6f4ff",
    kicker: { ko: "기술", en: "Stack", uz: "Stack" },
    title: { ko: "TypeScript", en: "TypeScript", uz: "TypeScript" },
    body: {
      ko: "React, Next.js, Node, NestJS, Express, MySQL, MongoDB.",
      en: "React, Next.js, Node, NestJS, Express, MySQL, MongoDB.",
      uz: "React, Next.js, Node, NestJS, Express, MySQL, MongoDB.",
    },
    meta: { ko: "웹", en: "Web", uz: "Veb" },
  },
  {
    id: "contact",
    tone: "#ff7a45",
    ink: "#1c0d06",
    kicker: { ko: "연락", en: "Contact", uz: "Aloqa" },
    title: { ko: "메일", en: "Email", uz: "Email" },
    body: {
      ko: "yusufjon6727@gmail.com · +82 10-8256-6727",
      en: "yusufjon6727@gmail.com · +82 10-8256-6727",
      uz: "yusufjon6727@gmail.com · +82 10-8256-6727",
    },
    meta: { ko: "서울", en: "Seoul", uz: "Seul" },
    href: "mailto:yusufjon6727@gmail.com",
  },
];

export const links = [
  { label: "GitHub", href: "https://github.com/sharifjonovyusufjon" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yusufjon-sharifjonov-20128a33a/" },
  { label: "Telegram", href: "https://t.me/YusufjonSharifjonov" },
];
