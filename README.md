# Akirabane Labs — Site web

Site vitrine d'**Akirabane Labs**, studio de développement web indépendant basé en France.  
Conception, développement et mise en ligne de sites vitrines, applications web et refontes.

---

## À propos du projet

Ce dépôt contient le code source complet du site [akirabanelabs.fr](https://akirabanelabs.fr), conçu et développé en interne.

Le site a été pensé pour maximiser la conversion tout en reflétant l'identité du studio : propre, rapide, sans fioriture. Zéro template, zéro CMS tiers, zéro dépendance superflue.

**Philosophie :**
- Code livré, pas loué — tout est maîtrisé de A à Z
- Performance avant tout — Lighthouse 90+ sur chaque page
- Design orienté conversion — chaque section a un objectif précis
- SEO technique intégré dès la structure, pas ajouté après

---

## Stack technique

| Couche | Techno |
|--------|--------|
| Framework | Next.js 16 (App Router) |
| Langage | TypeScript |
| Styles | CSS custom (tokens OKLCH, pas de framework UI) |
| Fonts | Geist Sans · JetBrains Mono · Instrument Serif |
| Déploiement | Export statique (`output: "export"`) |
| Serveur | VPS Ubuntu · nginx |
| SEO | JSON-LD Schema.org · sitemap.xml · OpenGraph |

---

## Architecture

```
app/
├── (subpages)/           # Route group — layout partagé sous-pages
│   ├── layout.tsx        # Nav + Footer communs
│   ├── a-propos/
│   ├── blog/
│   ├── realisations/[slug]/
│   └── services/
│       ├── site-vitrine/
│       ├── application-web/
│       └── refonte-audit/
├── page.tsx              # Homepage (landing longue + scroll snap)
├── layout.tsx            # Root layout (fonts, JSON-LD, metadata)
├── globals.css           # Design system complet (tokens, composants)
├── sitemap.ts            # Sitemap auto-généré
└── robots.ts             # robots.txt

components/
├── interactive/          # Composants client (Nav, ScrollSnap, ChatBot…)
├── sections/             # Sections homepage (Hero, Services, FAQ…)
└── ui/                   # Atomes réutilisables (Arrow, Logo…)

lib/
└── content.ts            # Toute la data du site (centralisée, typée)

public/
├── favicon.svg
├── opengraph-image.png
└── …
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page complète — hero, problèmes, solution, services, tarifs, process, réalisations, FAQ, contact |
| `/a-propos` | Profil Joshua Benon — parcours, stack, valeurs |
| `/services/site-vitrine` | Page service dédiée + SEO |
| `/services/application-web` | Page service dédiée + SEO |
| `/services/refonte-audit` | Page service dédiée + SEO |
| `/realisations/[slug]` | Pages projet détaillées |
| `/blog` | Hub blog (articles à venir) |

---

## Fonctionnalités notables

**Scroll snap premium**  
La homepage utilise un moteur de scroll section-par-section maison (wheel + keyboard + SnapNav latérale). Désactivé sur mobile et touch pour laisser le scroll natif. Les sous-pages scrollent normalement.

**Navigation avec dropdown**  
Menu desktop avec dropdown Services au hover. Sur mobile, menu burger avec sous-menu expandable (animation max-height). Lien "← Accueil" automatique sur les sous-pages.

**Design system OKLCH**  
Tokens CSS en `oklch()` pour le thème dark + accent mint. Responsive 4K → mobile via `clamp()` partout.

**SEO structurel**  
- Schema.org JSON-LD (Organization, Person, WebSite, FAQPage, Offer)
- Sitemap XML avec priorités et lastModified
- OpenGraph + Twitter Card
- Balises canoniques par page

**Reveal animations**  
Composant `Reveal` — fade-up via IntersectionObserver, sans librairie d'animation. Déclenché une seule fois, respecte `prefers-reduced-motion`.

---

## Services proposés

- **Site vitrine** — À partir de 750 € TTC · Livraison 2–4 semaines
- **Application web sur mesure** — À partir de 6 000 € TTC · Frontend + backend complets
- **Refonte & audit technique** — Diagnostic, performance, SEO, modernisation

**Contact :** contact@akirabanelabs.fr  
**Site :** [akirabanelabs.fr](https://akirabanelabs.fr)
