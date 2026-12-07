import { useEffect, useMemo, useState } from "react";
import { LANGS, cards, links, ui, type Lang } from "@/libs/studio";

const readLang = (): Lang => {
  if (typeof window === "undefined") return "ko";
  const saved = window.localStorage.getItem("ys-lang");
  return saved === "en" || saved === "uz" || saved === "ko" ? saved : "ko";
};

const Studio = () => {
  const [lang, setLang] = useState<Lang>("ko");
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const copy = ui[lang];

  useEffect(() => {
    const next = readLang();
    setLang(next);
    document.documentElement.lang = next;
  }, []);

  const chooseLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    window.localStorage.setItem("ys-lang", next);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((card) =>
      [card.title[lang], card.kicker[lang], card.body[lang], card.meta[lang]].join(" ").toLowerCase().includes(q),
    );
  }, [lang, query]);

  const index = Math.min(active, Math.max(visible.length - 1, 0));
  const current = visible[index];

  const go = (id: string) => {
    const found = cards.findIndex((card) => card.id === id);
    setQuery("");
    setActive(found < 0 ? 0 : found);
  };

  return (
    <div className="stage">
      <div className="shell">
        <header className="bar">
          <a className="brand" href="#top">
            Yusufjon
          </a>
          <nav className="links" aria-label="Sections">
            {copy.nav.map((item) => (
              <button key={item.id} type="button" className={current?.id === item.id ? "on" : ""} onClick={() => go(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>
          <label className="search">
            <span className="sr">{copy.search}</span>
            <input value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} placeholder={copy.search} />
          </label>
          <span className="open">{copy.open}</span>
          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((code) => (
              <button key={code} type="button" aria-pressed={lang === code} onClick={() => chooseLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        <section className="hero" id="top">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>
            <span>{copy.heroA}</span>
            <span>{copy.heroB}</span>
          </h1>
          <i className="orb a" aria-hidden="true" />
          <i className="orb b" aria-hidden="true" />
          <i className="orb c" aria-hidden="true" />
        </section>

        <div className="deck" aria-roledescription="carousel">
          {visible.length === 0 && <p className="empty">{copy.search}</p>}
          {visible.map((card, i) => {
            const delta = i - index;
            const hidden = Math.abs(delta) > 2;
            return (
              <button
                key={card.id}
                type="button"
                className={delta === 0 ? "card front" : "card"}
                style={{
                  background: card.tone,
                  color: card.ink,
                  transform: `translateX(${delta * 68}%) rotate(${delta * -7}deg) scale(${delta === 0 ? 1 : 0.9})`,
                  zIndex: 20 - Math.abs(delta),
                  opacity: hidden ? 0 : 1,
                  pointerEvents: hidden ? "none" : "auto",
                }}
                onClick={() => setActive(i)}
                aria-current={delta === 0 ? "true" : undefined}
              >
                <span className="kicker">{card.kicker[lang]}</span>
                <strong>{card.title[lang]}</strong>
                <em>{card.meta[lang]}</em>
              </button>
            );
          })}
        </div>

        <div className="controls">
          <button type="button" aria-label={copy.next} onClick={() => setActive((value) => (visible.length ? (Math.min(value, visible.length - 1) + 1) % visible.length : 0))}>
            ↗
          </button>
          <button type="button" aria-label={copy.reset} onClick={() => { setActive(0); setQuery(""); }}>
            ↻
          </button>
        </div>

        {current && (
          <section className="detail" aria-live="polite">
            <p>{current.body[lang]}</p>
            <div className="actions">
              {current.href && (
                <a href={current.href} target={current.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {copy.visit}
                </a>
              )}
              <a href="mailto:yusufjon6727@gmail.com">{copy.contact}</a>
              {links.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Studio;
