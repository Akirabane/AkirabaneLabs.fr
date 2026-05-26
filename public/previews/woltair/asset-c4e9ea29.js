/* =========================================================
   parts-1: Loader + Nav + Hero + Showreel + Services
   Direction éditoriale française
   ========================================================= */

const { useState, useEffect, useRef } = React;

/* ---------- helpers ---------- */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fallback: si l'IntersectionObserver ne se déclenche pas (iframe, visibilité, etc.)
    const fallback = setTimeout(() => el.classList.add("in"), 600);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        clearTimeout(fallback);
        el.classList.add("in");
        io.disconnect();
      }
    }, { threshold: 0, rootMargin: "0px 0px 120px 0px" });
    io.observe(el);
    return () => { clearTimeout(fallback); io.disconnect(); };
  }, []);
  return ref;
}

function Reveal({ children, className = "", delay = 0, as: As = "div" }) {
  const ref = useReveal();
  const cls = `reveal-up${delay ? ` delay-${delay}` : ""} ${className}`.trim();
  return <As ref={ref} className={cls}>{children}</As>;
}

function Frame({ children, label, tag, style, className = "" }) {
  return (
    <div className={`frame ${className}`} style={style}>
      <div className="frame-bg" />
      {tag && <div className="frame-tag">{tag}</div>}
      {label && <div className="frame-label">{label}</div>}
      {children}
    </div>
  );
}

/* ---------- LOADER : sobre, éditorial ---------- */
function Loader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`loader ${hidden ? "is-hidden" : ""}`}>
      <div className="loader-mark">
        <div className="word"><span>Wolt'Air</span></div>
        <div className="sub">Studio FPV — bonjour</div>
      </div>
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    h();
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#hero" className="nav-logo">
        Wolt'Air<span className="dot">.</span>
        <span className="suffix">FPV</span>
      </a>
      <div className="nav-links">
        <a href="#showreel">Showreel</a>
        <a href="#services">Prestations</a>
        <a href="#about">À propos</a>
        <a href="#pricing">Tarifs</a>
        <a href="#social">Sur les réseaux</a>
      </div>
      <a href="#contact" className="nav-cta">Démarrer un projet</a>
    </nav>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="hero" className="hero" data-screen-label="01 Hero">
      <div className="hero-caption">
        <span>Wolt'Air — Studio FPV indépendant</span>
        <div className="meta">
          <span><span className="dot" />Disponible · printemps 2026</span>
        </div>
      </div>

      <h1 className="hero-title">
        <span className="line"><span className="line-i">Films aériens,</span></span>
        <span className="line"><span className="line-i delay"><em>en immersion.</em></span></span>
      </h1>

      <div>
        <div className="hero-foot">
          <p className="hero-sub">
            Je tourne en drone FPV pour les marques, les mariages et les
            événements qui veulent <em>des images qu'on ne peut pas faire
            autrement</em>. Une seule prise. Un seul souffle. Sur-mesure.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Demander un devis <span className="arr">→</span>
            </a>
            <a href="#showreel" className="btn btn-ghost">
              Voir le showreel <span className="arr">→</span>
            </a>
          </div>
        </div>

        <div className="hero-trust">
          <div className="item">
            <strong>Toulouse</strong>
            <span className="lbl">Studio basé en région toulousaine</span>
          </div>
          <div className="item">
            <strong>France entière</strong>
            <span className="lbl">Déplacements selon les projets</span>
          </div>
          <div className="item">
            <strong>Sous 24 h</strong>
            <span className="lbl">Réponse à votre demande</span>
          </div>
          <div className="item">
            <strong>+240 projets</strong>
            <span className="lbl">Livrés depuis 2021</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SHOWREEL ---------- */
function Showreel() {
  return (
    <section id="showreel" className="section" data-screen-label="02 Showreel">
      <div className="showreel-head">
        <div>
          <Reveal>
            <span className="eyebrow"><span className="num">01</span><span className="dash" />Le Showreel</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="section-title">
              Showreel <em>2026.</em>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <p className="section-sub">
            Deux minutes pour traverser dix-huit mois de tournages —
            mariages, automobile, hôtellerie, événementiel. Un aperçu honnête
            de ce que je peux apporter à votre projet.
          </p>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <Frame className="showreel-frame"
          label="WOLT'AIR · SHOWREEL 2026"
          tag="2:14"
        >
          <button className="showreel-play" aria-label="Lire le showreel">
            Lire
          </button>
        </Frame>
      </Reveal>

      <div className="showreel-timeline">
        <span>00:00</span>
        <div className="track" />
        <span>02:14</span>
      </div>
    </section>
  );
}

/* ---------- SERVICES / PRESTATIONS ---------- */
const SERVICES = [
  {
    n: "01", title: "Entreprises",
    blurb: "Films de marque, présentation produit, traversées d'usine ou de bureaux. Pour des images qui sortent du film corporate classique.",
    color: "rgba(194,85,48,0.28)", color2: "rgba(80,90,110,0.18)"
  },
  {
    n: "02", title: "Mariages",
    blurb: "Du parvis aux premiers pas de danse, en une prise. Un film court, fluide, à offrir le lendemain — et à garder pour toujours.",
    color: "rgba(200,160,120,0.28)", color2: "rgba(180,140,110,0.2)"
  },
  {
    n: "03", title: "Automobile",
    blurb: "Suivis dynamiques, orbites, révélations. Pour les marques, garages et collectionneurs qui veulent montrer la voiture autrement.",
    color: "rgba(90,120,160,0.28)", color2: "rgba(194,85,48,0.18)"
  },
  {
    n: "04", title: "Événementiel",
    blurb: "Lancements, festivals, soirées. Des images livrées en 48 h, prêtes à publier sur vos réseaux et ceux de la marque.",
    color: "rgba(160,130,180,0.24)", color2: "rgba(194,85,48,0.16)"
  },
  {
    n: "05", title: "Immobilier & Hôtellerie",
    blurb: "Visites en plan-séquence du portail jusqu'à la suite. L'expérience d'arriver chez vous, vue d'un seul regard.",
    color: "rgba(180,160,130,0.24)", color2: "rgba(100,120,150,0.18)"
  },
  {
    n: "06", title: "Restaurants & Lieux",
    blurb: "Hôtels, restaurants, domaines, lieux de réception. Un film court qui donne envie de réserver, dès la première image.",
    color: "rgba(194,85,48,0.24)", color2: "rgba(160,140,110,0.2)"
  },
];

function Services() {
  return (
    <section id="services" className="section" data-screen-label="03 Prestations">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">02</span><span className="dash" />Prestations</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Six terrains, <em>un seul regard.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Chaque projet commence par un échange, un repérage sur place et une
            session de simulation. On valide la trajectoire ensemble avant
            d'allumer le premier moteur.
          </p>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <article className="service-card" key={s.n}>
              <Frame className="preview"
                style={{ "--c1": s.color, "--c2": s.color2, "--fx": "30%", "--fx2": "75%" }}
                label={`Prestation ${s.n}`} tag={s.title}
              />
              <div className="meta">
                <span><span className="num">{s.n}</span> — sur 06</span>
                <span>Voir →</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
              <a href="#contact" className="arrow">Parler de ce projet <span>→</span></a>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- CTA BAND ---------- */
function CtaBand({ text, cta = "Parler du projet", href = "#contact", emphasized }) {
  return (
    <section className="cta-band">
      <div className="cta-band-inner">
        <Reveal as="p">
          {text}
        </Reveal>
        <Reveal delay={1}>
          <a href={href} className="btn btn-primary">
            {cta} <span className="arr">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

Object.assign(window, { Reveal, Frame, Loader, Nav, Hero, Showreel, Services, CtaBand });
