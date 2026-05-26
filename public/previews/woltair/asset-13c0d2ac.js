/* =========================================================
   parts-3: Pricing · Contact · FinalCTA · Footer
   ========================================================= */

/* ---------- TARIFS — 8 cartes + modal ---------- */
const PRICING = [
  {
    id: "petit", num: "01", name: "Petit tournage",
    short: "Captation courte, un lieu unique.",
    price: { from: 350, to: 700 },
    tag: "1 à 2 heures sur place",
    desc: "Une session courte pour capter un produit, un lieu ou un moment précis. Idéal pour les besoins ponctuels qui demandent une image marquante sans la logistique d'un vrai shooting.",
    includes: [
      "1 à 2 heures sur place",
      "1 drone FPV cinématique",
      "Repérage rapide en arrivant",
      "Pilote seul",
    ],
    deliverables: [
      "1 vidéo de 20 à 40 secondes",
      "Étalonnage standard",
      "Livraison sous 7 jours",
      "Format 16:9 ou vertical au choix",
    ],
    idealFor: "Un produit, un local commercial, un teaser réseaux.",
  },
  {
    id: "demi", num: "02", name: "Demi-journée",
    short: "Format intermédiaire, plusieurs plans.",
    price: { from: 700, to: 1400 },
    tag: "4 heures sur place",
    desc: "Le format le plus polyvalent. Le temps de poser le décor, de varier les plans, et de capturer plusieurs ambiances dans une même session.",
    includes: [
      "4 heures sur place",
      "1 à 2 drones FPV",
      "Repérage & simulation préalables",
      "Pilote + assistant ND/réglages",
    ],
    deliverables: [
      "1 vidéo hero de 45 à 60 s",
      "2 formats verticaux courts",
      "Étalonnage CineLog",
      "Livraison sous 10 jours",
    ],
    idealFor: "Marques locales, restaurants, showroom, événements courts.",
  },
  {
    id: "journee", num: "03", name: "Journée complète",
    short: "Production cinéma, multi-rigs.",
    price: { from: 1200, to: 3000 },
    tag: "8 à 10 heures · 2 lieux possibles",
    desc: "Une journée entière dédiée à votre projet, avec un parc complet de drones pour varier les approches. Le format pour les films de marque qui demandent du soin.",
    includes: [
      "Journée complète, 2 lieux possibles",
      "Parc complet 3\" → 7\"",
      "Pilote + chef opérateur",
      "Repérage la veille si besoin",
    ],
    deliverables: [
      "1 film hero · 60 à 90 s",
      "4 à 6 cuts réseaux",
      "Étalonnage CineLog",
      "Livraison sous 2 semaines",
    ],
    idealFor: "Films de marque, automobile, hôtellerie haut de gamme.",
  },
  {
    id: "mariage", num: "04", name: "Mariage",
    short: "Du parvis aux premiers pas de danse.",
    price: { from: 500, to: 2500 },
    tag: "De la cérémonie au bal · sur-mesure",
    desc: "Un format adapté à votre journée — d'une simple présence d'1 h pour quelques plans-séquences emblématiques, à une couverture complète de la cérémonie jusqu'au bal.",
    includes: [
      "Présence de 1 à 10 heures",
      "FPV cinéma + caméra portée si besoin",
      "Coordination avec votre vidéaste",
      "Repérage la veille du jour J",
    ],
    deliverables: [
      "Film court · 1 à 5 minutes",
      "Teaser réseaux · 30 à 60 s",
      "Étalonnage cinéma chaud",
      "Livraison sous 3 semaines",
    ],
    idealFor: "Couples qui veulent un film différent, à offrir et à garder.",
  },
  {
    id: "immo", num: "05", name: "Immobilier premium",
    short: "Visites en plan-séquence.",
    price: { from: 250, to: 800 },
    tag: "1 à 3 heures sur place",
    desc: "Une visite en plan-séquence du portail jusqu'à la dernière pièce. Idéal pour les biens d'exception, hôtels particuliers, domaines viticoles ou locations saisonnières.",
    includes: [
      "1 à 3 heures sur place",
      "1 drone FPV cinéma 3\"",
      "Repérage rapide à l'arrivée",
      "Étalonnage clair et naturel",
    ],
    deliverables: [
      "1 visite vidéo de 60 à 90 s",
      "Format horizontal + vertical",
      "Livraison sous 5 à 7 jours",
      "Droits d'usage commerciaux inclus",
    ],
    idealFor: "Agences premium, propriétaires, locations courtes durées.",
  },
  {
    id: "corp", num: "06", name: "Corporate cinématique",
    short: "Films d'entreprise qui sortent du lot.",
    price: { from: 900, to: 3500 },
    tag: "Demi-journée à journée",
    desc: "Pour les entreprises qui veulent un film corporate qui n'a pas l'air corporate. On co-construit le scénario avec votre équipe communication avant de poser une seule trajectoire.",
    includes: [
      "Demi-journée à journée complète",
      "Storyboard validé avant tournage",
      "Drones FPV cinématiques",
      "Coordination avec votre équipe com",
    ],
    deliverables: [
      "1 film de marque · 60 à 120 s",
      "Versions courtes pour réseaux",
      "Étalonnage CineLog",
      "Livraison sous 3 semaines",
    ],
    idealFor: "Industrie, tech, agences, écoles, startups en growth.",
  },
  {
    id: "event", num: "07", name: "Événementiel & Festival",
    short: "Lancements, festivals, soirées.",
    price: { from: 1000, to: 4000 },
    tag: "Journée à plusieurs jours",
    desc: "Captation immersive d'un événement, d'un lancement de produit ou d'un festival. Format pensé pour livrer vite et alimenter les réseaux de la marque et des participants.",
    includes: [
      "Présence d'une journée à un week-end",
      "2 pilotes + parc complet",
      "Coordinateur sécurité sur site",
      "Captation foule et scène",
    ],
    deliverables: [
      "1 aftermovie · 90 s à 3 min",
      "Teaser livré le soir même",
      "6 à 12 cuts verticaux",
      "Livraison aftermovie sous 10 jours",
    ],
    idealFor: "Festivals, salons, lancements, soirées de marque.",
  },
  {
    id: "social", num: "08", name: "Pack réseaux sociaux",
    short: "Format vertical, série de cuts.",
    price: { from: 400, to: 1200 },
    tag: "Captation + montage série",
    desc: "Un pack pensé pour TikTok et Instagram Reels : on tourne pendant une demi-journée, et on en sort une série de courts verticaux prêts à publier sur plusieurs semaines.",
    includes: [
      "Demi-journée sur place",
      "Tournage spécifique vertical 9:16",
      "Repérage des trajectoires social-first",
      "Étalonnage rapide et punchy",
    ],
    deliverables: [
      "5 à 8 vidéos verticales de 15 à 30 s",
      "Sous-titres animés inclus",
      "Livraison sous 10 jours",
      "Conseils de calendrier de publication",
    ],
    idealFor: "Marques DTC, restaurants, hôtels, créateurs en croissance.",
  },
];

function PriceModal({ item, onClose }) {
  React.useEffect(() => {
    if (!item) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <div className={`pc-overlay ${item ? "is-open" : ""}`} onClick={onClose}>
      {item && (
        <div className="pc-modal" onClick={(e) => e.stopPropagation()}>
          <button className="pc-close" onClick={onClose} aria-label="Fermer">×</button>
          <div className="pc-modal-head">
            <div className="pc-modal-num">Prestation {item.num} · {item.tag}</div>
            <h3 className="pc-modal-name">{item.name}</h3>
            <p className="pc-modal-tag">{item.desc}</p>
          </div>
          <div className="pc-modal-body">
            <div className="pc-modal-col">
              <h6>Inclus dans la prestation</h6>
              <ul>{item.includes.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
            <div className="pc-modal-col">
              <h6>Livrables</h6>
              <ul>{item.deliverables.map((x, i) => <li key={i}>{x}</li>)}</ul>
            </div>
            <div className="pc-modal-col" style={{ gridColumn: "1 / -1" }}>
              <h6>Idéal pour</h6>
              <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "18px", color: "var(--ink-soft)", lineHeight: 1.4 }}>
                {item.idealFor}
              </p>
            </div>
          </div>
          <div className="pc-modal-price">
            <div>
              <span className="lbl">Fourchette indicative</span>
              <div className="val">{item.price.from} — {item.price.to} €</div>
              <small>Devis détaillé sous 24 h selon vos besoins.</small>
            </div>
            <a href="#contact" className="btn btn-primary" onClick={onClose}>
              Demander un devis <span className="arr">→</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function Pricing() {
  const [open, setOpen] = useState(null);
  const item = open ? PRICING.find((p) => p.id === open) : null;
  return (
    <section id="pricing" className="section" data-screen-label="09 Tarifs">
      <div className="section-head">
        <Reveal>
          <div>
            <span className="eyebrow"><span className="num">08</span><span className="dash" />Tarifs</span>
            <h2 className="section-title" style={{ marginTop: 14 }}>
              Des tarifs <em>clairs, dès le départ.</em>
            </h2>
          </div>
        </Reveal>
        <Reveal delay={1}>
          <p className="section-sub">
            Huit formats pour couvrir tous les besoins, des plus simples aux
            plus exigeants. Les fourchettes ci-dessous reflètent les pratiques
            du marché français — chaque devis est ensuite ajusté selon votre projet.
          </p>
        </Reveal>
      </div>

      <Reveal delay={2}>
        <div className="pricing-grid">
          {PRICING.map((p) => (
            <button key={p.id} className="price-card" onClick={() => setOpen(p.id)}>
              <span className="pc-num">{p.num} — Prestation</span>
              <div className="pc-body">
                <span className="pc-name">{p.name}</span>
                <span className="pc-short">{p.short}</span>
              </div>
              <div className="pc-foot">
                <span className="pc-price">
                  <em>À partir de</em>
                  {p.price.from} — {p.price.to} €
                </span>
                <span className="pc-arrow">↗</span>
              </div>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={3}>
        <p className="pricing-footer">
          Hors frais de déplacement & hébergement selon la distance. Devis détaillé sous 24 h.
        </p>
      </Reveal>

      <PriceModal item={item} onClose={() => setOpen(null)} />
    </section>
  );
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [file, setFile] = useState(null);
  return (
    <section id="contact" className="contact" data-screen-label="10 Contact">
      <div className="contact-grid">
        <div className="contact-info">
          <Reveal>
            <span className="eyebrow"><span className="num">09</span><span className="dash" />Contact</span>
          </Reveal>
          <Reveal delay={1}>
            <h2>Parlons de votre <em>projet.</em></h2>
          </Reveal>
          <Reveal delay={2}>
            <p>
              Réponse sous 24 h en semaine. Envoyez-moi le brief, les dates
              et le lieu — je vous propose un traitement, une équipe et un
              devis détaillé sous trois jours.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="contact-meta">
              <div className="row"><span className="lbl">Email</span><span className="val">bonjour@woltair.fr</span></div>
              <div className="row"><span className="lbl">Téléphone</span><span className="val">+33 6 00 00 00 00</span></div>
              <div className="row"><span className="lbl">Studio</span><span className="val">Toulouse, FR</span></div>
              <div className="row"><span className="lbl">Déplacements</span><span className="val">Toute la France</span></div>
              <div className="row"><span className="lbl">Réponse</span><span className="val">Sous 24 h</span></div>
              <div className="row"><span className="lbl">Assurance</span><span className="val">5 M€ — pro</span></div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Démo — connectez ce formulaire à votre endpoint."); }}>
            <div className="field">
              <label>Prénom & nom <span className="req">*</span></label>
              <input type="text" placeholder="Votre nom complet" required />
            </div>
            <div className="field">
              <label>Société / structure</label>
              <input type="text" placeholder="Marque, agence, studio…" />
            </div>

            <div className="field">
              <label>Type de projet <span className="req">*</span></label>
              <select required defaultValue="">
                <option value="" disabled>Choisir une prestation</option>
                <option>Entreprises</option>
                <option>Mariage</option>
                <option>Automobile</option>
                <option>Événementiel</option>
                <option>Immobilier / Hôtellerie</option>
                <option>Restaurant / Lieu</option>
                <option>Autre</option>
              </select>
            </div>
            <div className="field">
              <label>Budget envisagé</label>
              <select defaultValue="">
                <option value="" disabled>Choisir une fourchette</option>
                <option>250 – 800 €</option>
                <option>800 – 1 500 €</option>
                <option>1 500 – 3 000 €</option>
                <option>3 000 – 5 000 €</option>
                <option>5 000 € et +</option>
              </select>
            </div>

            <div className="field">
              <label>Lieu du tournage</label>
              <input type="text" placeholder="Ville, région" />
            </div>
            <div className="field">
              <label>Date envisagée</label>
              <input type="text" placeholder="JJ / MM / AAAA" />
            </div>

            <div className="field full">
              <label>Votre projet <span className="req">*</span></label>
              <textarea placeholder="Racontez-nous le projet, les livrables attendus et la deadline." required />
            </div>

            <div className="field full">
              <label>Moodboard / référence <span style={{ color: "var(--ink-mute)" }}>(optionnel)</span></label>
              <label className="file-drop">
                <span className="ico">+</span>
                <span>{file ? file.name : "Glissez un fichier ou cliquez pour en choisir un"}</span>
                <input type="file" style={{ display: "none" }}
                  onChange={(e) => setFile(e.target.files[0])} />
              </label>
            </div>

            <div className="form-submit">
              <span className="form-note">Réponse sous 24&nbsp;h — sécurisé & RGPD.</span>
              <button type="submit" className="btn btn-primary">
                Envoyer la demande <span className="arr">→</span>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section className="finalcta" data-screen-label="11 CTA finale">
      <div className="finalcta-bg" />
      <div className="finalcta-content">
        <Reveal>
          <div className="finalcta-eyebrow"><span className="dot" />Calendrier 2026 — quelques dates disponibles</div>
        </Reveal>
        <Reveal delay={1}>
          <h2>
            Créons des plans<br /><em>impossibles.</em>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <div className="actions">
            <a href="#contact" className="btn btn-primary">Démarrer un projet <span className="arr">→</span></a>
            <a href="#showreel" className="btn btn-ghost">Voir le showreel <span className="arr">→</span></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Wolt'Air <em>FPV.</em></h3>
          <p>
            Studio de prises de vues aériennes en drone FPV. Basé en région
            toulousaine, déplacements partout en France et à l'international
            selon les projets.
          </p>
        </div>
        <div className="footer-col">
          <h6>Studio</h6>
          <a href="#about">À propos</a>
          <a href="#bts">Coulisses</a>
          <a href="#clients">Clients</a>
          <a href="#pricing">Tarifs</a>
        </div>
        <div className="footer-col">
          <h6>Réseaux</h6>
          <a href="https://www.instagram.com/studio.woltair/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://www.tiktok.com/@woltair.fpv" target="_blank" rel="noreferrer">TikTok ↗</a>
          <a href="#">YouTube ↗</a>
          <a href="#">Vimeo ↗</a>
        </div>
        <div className="footer-col">
          <h6>Légal</h6>
          <a href="#">Mentions légales</a>
          <a href="#">Confidentialité</a>
          <a href="#">Certifications DGAC</a>
          <a href="#">Assurance</a>
        </div>
      </div>
      <div className="footer-bot">
        <span>© 2026 Wolt'Air FPV — tous droits réservés</span>
        <span><em>Films aériens, en immersion.</em></span>
        <span>Site v02</span>
      </div>
    </footer>
  );
}

Object.assign(window, { Pricing, Contact, FinalCTA, Footer });
