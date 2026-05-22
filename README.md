# HPA Débouchage — Migration WordPress → Lovable

Projet React/Vite/Tailwind compatible **Lovable** qui reprend à l'identique le contenu et le SEO du site original `https://hpa-debouchage.fr/`, avec un design moderne et épuré.

## Ce qui est préservé à l'identique

- **120 URLs** exactement les mêmes que sur WordPress (slugs inclus)
- **Titles** de chaque page
- **Meta descriptions**
- **Balises canonical**
- **OpenGraph** (og:title, og:description, og:image, og:url, og:type, og:locale, og:site_name)
- **Twitter Card**
- **Robots** (`index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1`)
- **JSON-LD / Schema.org** (WebSite, WebPage, ImageObject…)
- **Tous les Hn** (H1, H2, H3…) avec leur texte original
- **Tous les paragraphes** et listes
- **sitemap.xml** régénéré avec les 120 URLs
- **robots.txt**

Source de vérité SEO : `src/data/pages.json` (extraite par scraping du site original).

## Ce qui est nouveau

- **Design moderne & épuré** : palette bleue brand + neutres, typographie Inter + Plus Jakarta Sans, cartes, ombres douces, gradient hero, sticky CTA mobile
- **Responsive** mobile-first (Tailwind)
- **Sticky call bar** mobile pour faciliter l'appel
- **Composants réutilisables** : Hero, FeatureGrid, Gallery, CTASection, ProseContent, Seo

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3
- React Router 6 (routes identiques aux URLs WordPress)
- React Helmet Async (injection SEO côté client)
- Lucide React (icônes)

## Structure

```
hpa-lovable/
├── public/
│   ├── images/          # 22 images du site original
│   ├── sitemap.xml      # 120 URLs
│   ├── robots.txt
│   ├── _redirects       # SPA fallback (Netlify)
│   └── favicon.png
├── scripts/
│   └── prerender-seo.mjs   # génère un index.html par route avec SEO baked-in
├── src/
│   ├── App.tsx            # routeur — une <Route> par URL
│   ├── components/
│   │   ├── Header.tsx, Footer.tsx, Layout.tsx
│   │   ├── Hero.tsx, FeatureGrid.tsx, CTASection.tsx
│   │   ├── Gallery.tsx, ProseContent.tsx
│   │   ├── Seo.tsx          # tags <Helmet> par page
│   │   └── StickyCallBar.tsx
│   ├── pages/
│   │   ├── HomePage.tsx           # accueil
│   │   ├── ServicePage.tsx        # /debouchage-wc/, /debouchage-evier/
│   │   ├── CityServicePage.tsx    # /debouchage-canalisation-nanterre-92000/ …
│   │   ├── DepartmentPage.tsx     # /french_departments/92/
│   │   ├── ContactPage.tsx
│   │   ├── LegalPage.tsx
│   │   ├── JobPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── data/
│   │   └── pages.json     # toute la donnée SEO + contenu des 120 pages
│   ├── types.ts
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js, postcss.config.js
├── tsconfig.json, vite.config.ts
├── vercel.json
└── package.json
```

## Démarrer en local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build + pré-rendu SEO statique
npm run preview   # serveur statique du dist/
```

## Importer dans Lovable

Trois options :

### Option A — Importer via GitHub (recommandé)

1. Crée un repo GitHub vide (ex. `hpa-debouchage`).
2. Pousse le contenu de ce dossier : `git init && git add . && git commit -m "init" && git remote add origin … && git push -u origin main`
3. Dans Lovable → **New Project → Connect GitHub** → sélectionne le repo. Lovable détectera Vite + React et lancera le dev.

### Option B — Copier-coller dans Lovable

1. Crée un nouveau projet Lovable (template Vite + React + Tailwind).
2. Remplace les fichiers générés par ceux de ce dossier (en respectant la structure `src/`, `public/`, etc.).
3. Pousse les changements dans le chat Lovable : *"Replace project with my files"*.

### Option C — Utiliser ce code comme base

Tu peux aussi pousser ce projet sur Vercel/Netlify directement sans passer par Lovable. Le build (`npm run build`) génère un `dist/` statique avec une page HTML par URL.

## Formulaire de contact

Le formulaire dans `src/pages/ContactPage.tsx` est volontairement statique (`onSubmit` affiche une alerte). Tu pourras le brancher comme tu veux :

- **Supabase** (si tu uses Lovable+Supabase) : créer une table `contact_requests` et `INSERT` dans `onSubmit`
- **Formspree / FormSubmit / Web3Forms** : remplacer `<form>` par `<form action="https://formspree.io/f/…" method="POST">`
- **Resend / SendGrid / EmailJS** : appel d'API depuis `onSubmit`

## Migration SEO — checklist post-déploiement

Une fois le nouveau site en ligne sur le même domaine `hpa-debouchage.fr` :

1. **Vérifier les redirections** : les URLs sont identiques donc aucune redirection nécessaire.
2. **Re-soumettre le sitemap** dans Google Search Console (`/sitemap.xml`).
3. **Vérifier 5–10 pages** avec l'outil *Inspection d'URL* GSC pour confirmer que Google voit les bonnes meta.
4. **Vérifier la version mobile** dans GSC.
5. **PageSpeed** : avec un SPA Vite + Tailwind + 0 plugin WordPress, on doit gagner significativement en perf vs WordPress + Betheme.

## Données scrapées

Toute la donnée extraite du site original est dans `src/data/pages.json` (~520 Ko, 120 pages). Chaque entrée a :

```json
{
  "slug": "debouchage-canalisation-nanterre-92000",
  "url": "https://hpa-debouchage.fr/debouchage-canalisation-nanterre-92000/",
  "route": "/debouchage-canalisation-nanterre-92000/",
  "title": "...",
  "meta_description": "...",
  "canonical": "...",
  "og": { "title": "...", "description": "...", "image": "..." },
  "robots": "index, follow, ...",
  "schema_org": [ /* JSON-LD blocks */ ],
  "h1": [...], "h2": [...], "h3": [...],
  "paragraphs": [...],
  "lists": [{ "type": "ul", "items": [...] }],
  "images": [{ "src": "...", "alt": "...", "local": "/images/..." }],
  "internal_links": [{ "href": "...", "text": "..." }],
  "category": "city-canalisation"
}
```

Pour modifier le contenu d'une page, édite directement le JSON — pas besoin de toucher au code React.

## Catégories de pages (120 au total)

| Catégorie | Nombre | Exemple |
|---|---|---|
| `home` | 1 | `/` |
| `service-wc` | 1 | `/debouchage-wc/` |
| `service-evier` | 1 | `/debouchage-evier/` |
| `service-canalisation-dept` | 1 | `/debouchage-canalisation-92-hauts-de-seine/` |
| `service-wc-dept` | 1 | `/debouchage-toilette-wc-92-hauts-de-seine/` |
| `service-evier-dept` | 1 | `/debouchage-evier-92-hauts-de-seine/` |
| `city-canalisation` | 36 | `/debouchage-canalisation-nanterre-92000/` |
| `city-wc` | 36 | `/debouchage-toilette-wc-nanterre-92000/` |
| `city-evier` | 36 | `/debouchage-evier-nanterre-92000/` |
| `contact` | 1 | `/contact/` |
| `legal` | 1 | `/mentions-legales/` |
| `department` | 1 | `/french_departments/92/` |
| `job` | 3 | `/jobs/debouchage-canalisation/` |

---

Généré automatiquement par crawl de hpa-debouchage.fr. Bonne migration ! 🚿
