/* =========================================================
   parts-2: Experience · BTS · Clients · About · Social
   ========================================================= */

/* ---------- POURQUOI LE FPV ---------- */
const EXP_ROWS = [
  {
    n: "01", h: <>Des plans <em>qu'aucune autre caméra ne peut faire.</em></>,
    p: "Traverser une fenêtre, passer sous une chaise, glisser entre deux invités. Des trajectoires qu'aucune dolly, grue ou steadicam ne peut tracer.",
  },
  {
    n: "02", h: <>Le <em>plan-séquence</em>, sans coupure.</>,
    p: "Chaque film est pensé comme une seule prise continue. Pas de coupes au montage — la coupe, c'est la trajectoire qui la fait.",
  },
  {
    n: "03", h: <>La vitesse, <em>au service de l'émotion.</em></>,
    p: "La vitesse n'est jamais une fin. C'est un rythme — celui de la musique, du regard, de l'instant. Toujours calé sur ce que vous voulez faire ressentir.",
  },
  {
    n: "04", h: <>Un point de vue <em>que vos invités n'auront pas.</em></>,
    p: "Le FPV ne filme pas la scène d'à côté, il la traverse. Le spectateur devient acteur du moment — une perspective qui marque, longtemps.",
  },
];

function Experience() {
  return (
    <section id="why" className="section" data-screen-label="04 Pourquoi le FPV">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">03</span><span className="dash" />Pourquoi le FPV</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Le plan que vous <em>n'avez jamais vu.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Le FPV n'est pas un drone différent — c'est une autre langue.
            Pensée pour la chorégraphie, la vitesse et un regard
            que personne d'autre ne peut offrir.
          </p>
        </Reveal>
      </div>

      <div className="exp">
        <div className="exp-left">
          <Reveal>
            <Frame
              label="Repérage · Toulouse"
              tag="Travel-shot"
              style={{ "--c1": "rgba(194,85,48,0.28)", "--c2": "rgba(80,70,60,0.2)", aspectRatio: "4/5" }} />
          </Reveal>
          <Reveal delay={1}>
            <p>
              «&nbsp;On ne filme pas un événement, on le traverse.&nbsp;»
            </p>
          </Reveal>
        </div>

        <div className="exp-right">
          {EXP_ROWS.map((r, i) => (
            <Reveal key={r.n} delay={i + 1} className="exp-row">
              <div className="num">{r.n}</div>
              <div>
                <h4>{r.h}</h4>
                <p>{r.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- COULISSES / BTS ---------- */
function BTS() {
  const tiles = [
    { c: "t1", label: "Tournage · Pic du Midi", tag: "Vue pilote", c1: "rgba(194,85,48,0.3)" },
    { c: "t2", label: "Drone 5\" cinématique", tag: "Rig n°02", c1: "rgba(100,120,140,0.24)", c2: "rgba(194,85,48,0.14)" },
    { c: "t3", label: "Lunettes FPV Goggles V3", tag: "Vue immersive", c1: "rgba(160,140,100,0.22)" },
    { c: "t4", label: "Montage CinéCam · ND", tag: "Atelier", c1: "rgba(140,160,180,0.22)", fx: "70%", fy: "30%" },
    { c: "t5", label: "Atelier · Toulouse", tag: "Préparation", c1: "rgba(194,85,48,0.26)", c2: "rgba(70,60,50,0.18)" },
    { c: "t6", label: "Jour 03 · 17h42", tag: "Sur le tournage", c1: "rgba(140,120,160,0.22)" },
  ];
  return (
    <section id="bts" className="section" data-screen-label="05 Coulisses">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">04</span><span className="dash" />Les coulisses</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Le matériel, <em>le terrain, le geste.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Rigs FPV cinématiques construits à la main, transmission FPV-Link Pro
            et liaisons doublées. CinéCam et MicroCinéma 6K sous nacelle ND. Tout est
            préparé, simulé, répété avant le premier décollage.
          </p>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <div className="bts-grid">
          {tiles.map((t, i) => (
            <Frame key={i} className={`bts-tile ${t.c}`}
              label={t.label} tag={t.tag}
              style={{ "--c1": t.c1, "--c2": t.c2 || "rgba(0,0,0,0.15)", "--fx": t.fx || "30%", "--fy": t.fy || "40%" }} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- CLIENTS / TÉMOIGNAGES ---------- */
const CLIENTS = [
  "Maison Albar", "Domaine de Lasserre", "Château Lagrézette", "AeroLab",
  "AéroSud", "AéroPatrimoine", "Maison Blanc", "L'Oustalet",
  "Le Cinq Codet", "Maison Vincens", "Studio Lumière", "Atelier Cézanne",
];

const TESTIMONIALS = [
  { q: "Un plan-séquence à travers toute la suite, tourné en fin de soirée et validé pour la campagne le lendemain matin. On n'avait jamais vu nos espaces comme ça.", n: "Clara Fontaine", r: "Directrice de marque · Hôtellerie" },
  { q: "On a travaillé avec deux autres studios FPV avant. Wolt'Air est le premier qui prend le temps de comprendre la marque avant de proposer une trajectoire.", n: "Marc Vidal", r: "Réalisateur · Automobile" },
  { q: "Notre teaser a fait plus de 8 millions de vues sur Instagram. Le plan d'entrée est devenu le post épinglé du compte.", n: "Inès Vossen", r: "Responsable réseaux · Mode" },
];

function Clients() {
  return (
    <section id="clients" className="section" data-screen-label="06 Clients">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">05</span><span className="dash" />Quelques clients</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Des marques qui ne <em>se contentent pas.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Des maisons aux ateliers. Beaucoup de projets restent confidentiels —
            voici une partie de celles et ceux pour qui nous filmons.
          </p>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <div className="clients-grid">
          {CLIENTS.map((c) => (
            <div key={c} className="client-cell">{c}</div>
          ))}
        </div>
      </Reveal>

      <div className="testimonials">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i + 1} className="testimonial">
            <span className="mark">“</span>
            <p>{t.q}</p>
            <div className="who">
              <div className="name">{t.n}</div>
              <div className="role">{t.r}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- À PROPOS ---------- */
function About() {
  return (
    <section id="about" className="about" data-screen-label="07 À propos">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">06</span><span className="dash" />À propos</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Un pilote. <em>Cent plans impossibles.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Wolt'Air est un studio à taille humaine, basé en région toulousaine.
            Un pilote, une caméra, un regard — au service de marques et de couples
            qui veulent voir leur histoire racontée autrement.
          </p>
        </Reveal>
      </div>

      <div className="about-grid">
        <Reveal>
          <Frame className="about-portrait"
            label="Portrait · Atelier"
            tag="Jour 04"
            style={{ "--c1": "rgba(194,85,48,0.26)", "--c2": "rgba(80,70,60,0.22)", "--fx": "55%", "--fy": "30%" }} />
        </Reveal>

        <Reveal delay={1}>
          <div className="about-copy">
            <h3 className="about-name">
              Pilote, monteur, <em>et un peu bricoleur.</em>
            </h3>
            <p className="about-bio">
              J'ai commencé le drone FPV en freestyle il y a six ans, par passion.
              Premier tournage corporate en 2021, première campagne automobile
              en 2022. Aujourd'hui je vis de ce métier, et chaque drone du studio
              est monté à la main, dans l'atelier à Toulouse.
            </p>
            <p className="about-bio">
              Avant chaque tournage, je prends le temps de venir sur place,
              de discuter avec vous, et de répéter les trajectoires en
              simulateur. Le FPV est spectaculaire, mais c'est avant tout une
              question de préparation et de confiance.
            </p>

            <div className="about-location">
              <span className="lbl">Basé en région toulousaine</span>
              <p>Déplacements possibles partout en France selon les projets.</p>
              <small>Des frais de déplacement peuvent s'appliquer selon la distance.</small>
            </div>

            <div className="about-tags">
              {["Pilote certifié DGAC", "Catégorie ouverte A1/A3", "Assurance pro 5 M€", "Drones 3\"–7\" cinéma", "CinéCam · MicroCinéma 6K · CineCore", "Français · English"].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="about-stats">
              <div className="about-stat"><strong>+240</strong><div className="lbl">Projets livrés</div></div>
              <div className="about-stat"><strong>38</strong><div className="lbl">Villes filmées</div></div>
              <div className="about-stat"><strong>62 M</strong><div className="lbl">Vues cumulées</div></div>
            </div>

            <a href="#contact" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
              Parler de votre projet <span className="arr">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- RÉSEAUX SOCIAUX ---------- */
const FEED = [
  { plat: "Instagram · @studio.woltair", views: "2,1 M vues", c1: "rgba(194,85,48,0.3)", c2: "rgba(80,90,120,0.18)", fx: "30%" },
  { plat: "TikTok · @woltair.fpv",      views: "8,4 M vues",  c1: "rgba(120,140,180,0.26)", c2: "rgba(194,85,48,0.18)", fx: "70%" },
  { plat: "Instagram · Reel",            views: "412 K vues",   c1: "rgba(180,160,130,0.24)", c2: "rgba(100,120,150,0.18)", fx: "50%" },
  { plat: "TiKTok · 4K",                 views: "1,2 M vues",   c1: "rgba(160,130,180,0.22)", c2: "rgba(194,85,48,0.18)", fx: "20%" },
  { plat: "Instagram · Reel",            views: "988 K vues",   c1: "rgba(194,85,48,0.26)", c2: "rgba(80,70,60,0.22)", fx: "60%" },
  { plat: "TikTok · Coulisses",          views: "344 K vues",   c1: "rgba(140,160,180,0.22)", c2: "rgba(194,85,48,0.18)", fx: "75%" },
];

function Social() {
  return (
    <section id="social" className="section" data-screen-label="08 Réseaux">
      <div className="social-head">
        <div>
          <Reveal>
            <span className="eyebrow"><span className="num">07</span><span className="dash" />Sur les réseaux</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Les derniers vols, <em>en direct.</em>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <div className="social-handles">
            <a href="https://www.instagram.com/studio.woltair/" target="_blank" rel="noreferrer"><span className="live" />Instagram · @studio.woltair</a>
            <a href="https://www.tiktok.com/@woltair.fpv" target="_blank" rel="noreferrer"><span className="live" />TikTok · @woltair.fpv</a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <div className="social-grid">
          {FEED.map((f, i) => (
            <div key={i} className={`social-card ${i === 0 ? "wide" : ""}`}>
              <Frame
                style={{ "--c1": f.c1, "--c2": f.c2, "--fx": f.fx, "--fy": "40%", height: "100%" }} />
              <span className="plat">{f.plat}</span>
              <span className="views">{f.views}</span>
              <div className="play-mini" />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

Object.assign(window, { Experience, BTS, Clients, About, Social });
