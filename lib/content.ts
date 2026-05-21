export const SLOGANS = {
  impact: {
    parts: ["Code. Design. ", "Impact."],
    sub: "Akirabane Labs conçoit, code et livre des sites et applications web pensés pour convertir. Un studio indépendant, un seul interlocuteur, du brief au déploiement.",
  },
  idee: {
    parts: ["Votre site web, ", "en mieux."],
    sub: "Sites vitrines, applications web, refontes. Un développeur fullstack indépendant qui prend votre projet en charge de A à Z, sans intermédiaire.",
  },
  livrer: {
    parts: ["Concevoir, coder, ", "livrer."],
    sub: "Sites vitrines et applications web sur mesure. Un studio indépendant, un interlocuteur unique, zéro dette technique.",
  },
  studio: {
    parts: ["Le studio web ", "qui livre vraiment."],
    sub: "Conception, développement, mise en ligne. Akirabane Labs accompagne entrepreneurs, TPE/PME et indépendants du brief au produit fini.",
  },
} as const;

export type SloganKey = keyof typeof SLOGANS;

export const PROBLEMS = [
  { label: "01", title: "Un site lent, daté, ou tout simplement absent", body: "Votre vitrine en ligne ne reflète pas la qualité de votre travail. Les visiteurs partent avant même de comprendre ce que vous proposez." },
  { label: "02", title: "Personne ne vous trouve sur Google", body: "Sans structure technique propre ni SEO de base, vous restez invisible pendant que vos concurrents captent vos clients." },
  { label: "03", title: "Votre site existe mais ne génère rien", body: "Pas de message clair, pas de parcours pensé, pas d'appel à l'action. Les visiteurs viennent et repartent sans vous contacter." },
  { label: "04", title: "Une image qui n'inspire pas confiance", body: "Un design générique, un template flou, des photos d'archive : votre crédibilité est entamée avant le premier échange." },
];

export const SOLUTION_BULLETS = [
  "Sites et applications web modernes, conçus sur mesure pour votre activité.",
  "Performance réelle : temps de chargement rapide, SEO de base inclus.",
  "Design orienté conversion — chaque page a un objectif clair.",
  "Un seul interlocuteur, du premier échange à la mise en ligne.",
];

export const SOLUTION_BEFORE_AFTER = [
  { k: "Avant", v: "Site lent, design daté, score Lighthouse faible", tone: "weak" as const },
  { k: "Après", v: "Site rapide, moderne, score 90+", tone: "strong" as const },
  { k: "Avant", v: "Aucun contact entrant via le site", tone: "weak" as const },
  { k: "Après", v: "Formulaire clair + parcours qui convertit", tone: "strong" as const },
  { k: "Avant", v: "Image floue, crédibilité basse", tone: "weak" as const },
  { k: "Après", v: "Identité professionnelle, confiance immédiate", tone: "strong" as const },
];

export const SERVICES = [
  {
    tag: "01, Vitrine",
    title: "Site vitrine",
    body: "Votre présence en ligne professionnelle. Design sur mesure, chargement rapide, responsive, SEO de base intégré. Le site qui donne envie de vous contacter.",
    bullets: ["Design responsive sur mesure", "Performance & SEO de base inclus", "Mise en ligne accompagnée + 1 mois de suivi"],
    href: "/services/site-vitrine",
  },
  {
    tag: "02, Application",
    title: "Application web sur mesure",
    body: "Outils internes, plateformes clients, tableaux de bord. Frontend et backend conçus, développés et livrés ensemble. Code propre, documenté, à vous.",
    bullets: ["Frontend + backend complets", "Authentification, base de données, API", "Code livré, propriété client"],
    href: "/services/application-web",
  },
  {
    tag: "03, Refonte",
    title: "Refonte & audit technique",
    body: "Votre site existant est lent, daté ou mal référencé ? Audit technique, refonte design ou optimisation ciblée — intervention ponctuelle, sans engagement.",
    bullets: ["Audit performance + accessibilité", "Refonte design ou technique ciblée", "Intervention ponctuelle, pas d'abonnement"],
    href: "/services/refonte-audit",
  },
];

export const PRICING_TIERS = [
  {
    tag: "Essentiel",
    price: "750 €",
    from: "à partir de",
    currency: "TTC",
    title: "Site vitrine simple",
    desc: "Une page professionnelle pour exister en ligne. Idéal pour démarrer avec une présence propre et efficace.",
    includes: ["Design responsive sur mesure", "Page unique optimisée", "SEO de base inclus", "Mise en ligne accompagnée"],
    featured: false,
    details: {
      forWho: "Indépendants, artisans, freelances, porteurs de projet qui ont besoin d'une présence web professionnelle simple et efficace pour être trouvables, crédibles, et joignables.",
      timeline: "2 à 3 semaines",
      payment: "30% à la signature, 70% à la livraison",
      deliverables: [
        "Design sur mesure (pas de template)",
        "Page unique structurée et orientée conversion",
        "Responsive parfait mobile / tablette / desktop",
        "Optimisation des temps de chargement",
        "Balises SEO de base (title, meta description, OG)",
        "Formulaire de contact fonctionnel",
        "Code source livré, propriété client",
      ],
      extras: [
        "Hébergement à votre charge (je vous guide pour le choix)",
        "Achat du nom de domaine assisté",
        "1 mois de suivi pour les ajustements",
      ],
      notIncluded: ["Rédaction de contenu (vous fournissez les textes)", "Création de logo (option ajoutable)", "Maintenance long terme (à la demande à 70 €/h)"],
    },
  },
  {
    tag: "Professionnel",
    price: "1 500 €",
    from: "à partir de",
    currency: "TTC",
    title: "Site vitrine complet",
    desc: "Votre vitrine professionnelle complète, livrée clé en main. Le format le plus demandé.",
    includes: ["Design responsive multi-sections", "SEO de base + performance optimisée", "Formulaire de contact intégré", "1 mois de suivi inclus"],
    featured: true,
    details: {
      forWho: "TPE, PME, entrepreneurs établis ou en croissance qui veulent un site professionnel complet, structuré, et qui inspire confiance immédiatement.",
      timeline: "3 à 4 semaines",
      payment: "30% à la signature, 70% à la livraison",
      deliverables: [
        "Design sur mesure premium",
        "Multi-sections (services, à propos, témoignages, FAQ…)",
        "Animations et micro-interactions soignées",
        "Responsive parfait sur toutes tailles",
        "Performance optimisée (score Lighthouse 90+)",
        "SEO de base complet (balises, sitemap, robots, OpenGraph)",
        "Formulaire de contact avec validation",
        "Mentions légales + RGPD",
        "Code source livré, documentation incluse",
      ],
      extras: [
        "1 mois de suivi inclus (corrections, ajustements mineurs)",
        "Assistance mise en ligne complète",
        "Formation prise en main si CMS",
      ],
      notIncluded: ["Rédaction de contenu complète (option en supplément)", "Hébergement (à votre charge, je vous guide)"],
    },
  },
  {
    tag: "Premium",
    price: "3 000 €",
    from: "à partir de",
    currency: "TTC",
    title: "Vitrine multi-pages",
    desc: "Site structuré, contenu travaillé, SEO soigné et branding cohérent. Pour les projets qui veulent aller plus loin.",
    includes: ["Architecture multi-pages complète", "SEO sémantique + contenu optimisé", "Identité visuelle travaillée", "1 mois de suivi inclus"],
    featured: false,
    details: {
      forWho: "Entreprises établies, agences, marques qui veulent une présence en ligne ambitieuse avec contenu travaillé, SEO sémantique, et identité visuelle cohérente.",
      timeline: "4 à 6 semaines",
      payment: "30% à la signature, 70% à la livraison",
      deliverables: [
        "Architecture multi-pages réfléchie (services, blog, projets, etc.)",
        "Identité visuelle développée (palette, typographie, design system léger)",
        "SEO sémantique avancé (structure de données, schema.org, JSON-LD)",
        "Optimisation des Core Web Vitals (LCP, FID, CLS)",
        "Animations premium et transitions",
        "CMS léger si besoin (édition du contenu autonome)",
        "Optimisation images et lazy-loading",
        "Sitemap XML dynamique, robots.txt configuré",
        "Multilingue possible (option)",
      ],
      extras: [
        "Conseil éditorial et copywriting d'aide",
        "1 mois de suivi inclus",
        "Formation à l'édition de contenu",
      ],
      notIncluded: ["Création de logo professionnel (partenaire designer recommandé)", "Hébergement (à votre charge)"],
    },
  },
  {
    tag: "Sur mesure",
    price: "6 000 €",
    from: "à partir de",
    currency: "TTC",
    title: "Application web",
    desc: "Outil métier, plateforme ou application complète. Frontend + backend, périmètre défini ensemble sur devis.",
    includes: ["Frontend + backend complets", "Auth, base de données, API", "Documentation + formation", "1 mois de suivi inclus"],
    featured: false,
    details: {
      forWho: "Entreprises avec un besoin métier spécifique : outil interne, plateforme client, dashboard, espace membre, SaaS MVP. Périmètre défini ensemble.",
      timeline: "6 à 12 semaines selon complexité",
      payment: "30% à la signature, paiements échelonnés possibles",
      deliverables: [
        "Frontend moderne (React / Next.js)",
        "Backend complet (Node.js, PostgreSQL)",
        "Authentification utilisateurs (email/SSO selon besoin)",
        "Base de données dimensionnée",
        "API REST ou tRPC selon contexte",
        "Tableau de bord administrateur",
        "Sécurité (RGPD, validation, sanitization)",
        "Tests unitaires sur logique critique",
        "Documentation technique + utilisateur",
        "Code source livré, propriété client complète",
      ],
      extras: [
        "Cahier des charges et spécifications détaillées",
        "Maquettes UX/UI validées avant développement",
        "Démos hebdomadaires d'avancement",
        "Formation équipe à l'usage",
        "1 mois de suivi inclus pour corrections",
      ],
      notIncluded: ["Hébergement et services tiers (à votre charge)", "Maintenance long terme (à la demande à 70 €/h)"],
    },
  },
];

export const PRICING_META = [
  { k: "Refonte / Audit", v: "Sur devis, dès 750 €", d: "Le prix dépend de la complexité du site existant. Devis gratuit après analyse de votre situation." },
  { k: "Maintenance / Support", v: "70 €/h TTC", d: "Interventions à la demande après le mois de suivi inclus. Pas d'abonnement, pas d'engagement." },
  { k: "Paiement", v: "30% / 70%", d: "30% d'acompte au lancement, 70% à la livraison. Devis ferme, aucun frais caché." },
  { k: "Hébergement", v: "À votre charge", d: "Type OVH, Vercel ou équivalent. Je vous guide pour le choix et la mise en place, vous restez propriétaire." },
];

export const DELIVERY_ITEMS = [
  { k: "Code livré", v: "Vous récupérez le code source complet. Aucune dépendance à un prestataire." },
  { k: "Documentation + formation", v: "Une doc claire et une session de prise en main pour vous rendre autonome." },
  { k: "1 mois de suivi inclus", v: "Corrections, ajustements, petites évolutions. Sans surcoût ni engagement." },
  { k: "Hébergement à votre charge", v: "Type OVH, Vercel, Netlify — je vous guide pour le choix et la mise en place." },
  { k: "Support à la demande", v: "Pas d'abonnement. Si vous avez besoin de moi après le suivi, c'est sur devis ponctuel à 70 €/h." },
];

export const WHY_ITEMS = [
  { n: "01", title: "Un studio indépendant, pas une agence.", body: "Pas d'intermédiaire, pas de chef de projet qui traduit mal votre besoin. Vous parlez en direct à la personne qui conçoit, code et livre votre projet." },
  { n: "02", title: "Des outils modernes, un regard humain.", body: "J'utilise des outils modernes pour itérer rapidement, mais chaque décision technique, chaque ligne de code et chaque choix design est validé et contrôlé par moi. Pas de surprise." },
  { n: "03", title: "Rapide à livrer, rapide à charger.", body: "Premiers livrables visibles en quelques jours. Le produit final charge en moins de 2 secondes, sur mobile comme sur desktop." },
  { n: "04", title: "Code propre, sans dette cachée.", body: "Stack moderne et maîtrisée. Pas de plugin obscur, pas de hack temporaire. Vous gardez la main sur le produit, même sans moi." },
  { n: "05", title: "Votre objectif d'abord, la technique ensuite.", body: "On commence par comprendre ce que vous voulez accomplir, pas par choisir un framework. Chaque décision technique sert un résultat concret pour votre activité." },
];

export const PROCESS_STEPS = [
  { n: "1", title: "Échange & cadrage", body: "30 minutes en visio ou par téléphone. On parle de votre activité, votre objectif, votre budget. Je reviens avec un plan clair et un devis ferme.", ms: "Jour 1–3" },
  { n: "2", title: "Design & développement", body: "Maquettes, validation, puis développement. Vous voyez le projet avancer et vous validez à chaque étape. Pas de mauvaise surprise à la livraison.", ms: "Semaine 1–6" },
  { n: "3", title: "Livraison & mise en ligne", body: "Déploiement, tests, optimisation. Vous repartez avec un site en ligne, documenté, et un mois de suivi inclus pour les ajustements.", ms: "Jour J" },
];

export const WORK_PROJECTS = [
  {
    tag: "Studio web",
    name: "Akirabane Labs",
    result: "Ce site. Dark design sur mesure, JSON-LD @graph structuré, Core Web Vitals 90+, TTFB 73 ms sur Vercel Edge CDN. La preuve que le studio mange sa propre cuisine.",
    year: "2025",
    preview: null as string | null,
    previewModal: null as string | null,
    accentColor: "#54d3a8",
    note: "Vous y êtes" as string | null,
    slug: "akirabane-labs",
  },
  {
    tag: "Site vitrine",
    name: "Wolt'Air FPV",
    result: "Site one-page pour un studio de drone FPV cinématographique. Design éditorial sur fond crème, typographie serif expressive, galerie immersive. Livraison imminente.",
    year: "2025",
    preview: "/previews/woltair.html" as string | null,
    previewModal: "/previews/woltair/index.html" as string | null,
    accentColor: "#c25530",
    note: null as string | null,
    slug: "woltair-fpv",
  },
  {
    tag: "Refonte concept",
    name: "Complexe aquatique",
    result: "Refonte conceptuelle d'un complexe aquatique régional. 14 sections structurées, parcours utilisateur repensé, design immersif orienté conversion.",
    year: "2025",
    preview: "/previews/site-piscine.html" as string | null,
    previewModal: null as string | null,
    accentColor: "#00B4D8",
    note: null as string | null,
    slug: "complexe-aquatique",
  },
];

export const TESTIMONIALS = [
  {
    quote: "J'avais besoin d'un site vitrine professionnel rapidement, sans me retrouver avec un template générique que tout le monde reconnaît. Le résultat a dépassé mes attentes — design soigné, chargement rapide, et une vraie prise en charge du début à la fin. Je recommande sans hésiter.",
    name: "Vincent Wolters",
    role: "Site vitrine",
    initials: "VW",
  },
];

export const TECH_STACK = [
  "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Tailwind CSS", "Prisma", "Vercel", "Supabase",
  "Astro", "Figma", "IA assistée", "Cursor",
];

export const FAQ_ITEMS = [
  { q: "Combien coûte un site vitrine ?", a: "Un site vitrine simple (one-page) démarre à 750 € TTC. Un site vitrine complet professionnel à partir de 1 500 € TTC. Une vitrine multi-pages avec SEO et branding travaillés à partir de 3 000 € TTC. Chaque devis est ferme et détaillé, sans frais cachés." },
  { q: "Combien coûte une application web ?", a: "Une application web sur mesure (frontend + backend) démarre à 6 000 € TTC. Le périmètre exact et le prix sont définis ensemble après un premier échange. Devis ferme avant tout engagement." },
  { q: "Et pour une refonte de site existant ?", a: "Le prix dépend de la complexité : type de site, niveau de refonte nécessaire, optimisation SEO, restructuration du contenu. Comptez à partir de 750 € TTC pour les interventions simples. Devis gratuit après analyse de votre site actuel." },
  { q: "Quels sont les délais ?", a: "Site vitrine : 2 à 4 semaines. Application web : 4 à 10 semaines selon le périmètre. Premier échange et devis sous 48h, démarrage sous 7 jours après validation." },
  { q: "Quels types de projets prenez-vous en charge ?", a: "Sites vitrines (one-page ou multi-pages), applications web sur mesure (frontend + backend), refontes et audits techniques. Pour les entrepreneurs, TPE/PME, indépendants et porteurs de projets qui veulent un site web fiable et professionnel." },
  { q: "Vous travaillez seul ou en équipe ?", a: "Akirabane Labs est un studio indépendant. Vous travaillez en direct avec un seul interlocuteur, du premier échange à la mise en ligne. Pour des besoins très spécifiques (motion design, branding complet, etc.), je m'appuie ponctuellement sur des partenaires de confiance." },
  { q: "Et après la mise en ligne ?", a: "Vous recevez le code source complet, une documentation et une prise en main. 1 mois de suivi est inclus pour les corrections et ajustements. Ensuite, vous êtes autonome. Si vous avez besoin d'une intervention, c'est sur devis ponctuel à 70 €/h TTC." },
  { q: "Qui gère l'hébergement ?", a: "L'hébergement reste à votre charge (OVH, Vercel, Netlify ou équivalent). Je vous guide pour le choix et la mise en place. Vous restez propriétaire de votre infrastructure, sans dépendance." },
  { q: "Comment se passe le paiement ?", a: "30% d'acompte au lancement du projet, 70% à la livraison. Devis ferme validé avant tout démarrage, aucun frais caché." },
];

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const NAV_LINKS: NavItem[] = [
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Site vitrine",       href: "/services/site-vitrine" },
      { label: "Application web",    href: "/services/application-web" },
      { label: "Refonte & audit",    href: "/services/refonte-audit" },
    ],
  },
  { label: "Réalisations", href: "#work" },
  { label: "À propos",     href: "/a-propos" },
  { label: "Blog",         href: "/blog" },
  { label: "Contact",      href: "#contact" },
];

export const SITE_CONFIG = {
  theme: "dark",
  accent: "mint",
  logo: "slash",
  slogan: "idee" as SloganKey,
  showWork: true,
  showTestimonials: true,
  showTicker: true,
  showChatbot: true,
};
