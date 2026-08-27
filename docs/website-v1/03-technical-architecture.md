# Edhutech — Technical Architecture

> Version 1.2 · August 24, 2026
> Status: approved technical architecture for Edhutech Website V1.  
> Repository language policy: code, technical documentation, comments, tests, configuration, agent prompts, Work/Task descriptions, and commit messages are written in English. Localized user-facing content uses its target language.

---

## 1. Purpose

This document defines **how Edhutech V1 is built and operated technically**.

It prevents implementation Works from reinterpreting stack, modularity, localization, theme, content, Blog, infrastructure, security, testing, and deployment decisions.

It does not define approved website copy and does not redesign Signal Editorial.

### 1.1 Sources of truth

1. `01-copy-master.md` — positioning, content architecture, editorial SEO, approved localized copy.
2. `02-design-system-signal-editorial.md` — visual identity, design tokens, component behavior, visual accessibility.
3. `03-technical-architecture.md` — software architecture and infrastructure.
4. `04-implementation-plan.md` — sequence, dependencies, gates, and launch.

When a technical note conflicts with generic Skills, external examples, or older implementation notes, these project sources prevail.

---

## 2. Architectural definition

Edhutech is:

> **A modular, static-first, content-driven, component-driven web monolith built with Astro, with isolated serverless/edge capabilities and Cloudflare as the delivery and security layer.**

### 2.1 Principles

1. **Static-first, not static-only.**
2. **Component-driven.**
3. **Content-driven.**
4. **Domain-oriented.**
5. **Progressive complexity.**
6. **Local first, shared when proven reusable.**
7. **Dependencies point toward lower, more generic layers.**
8. **Provider isolation where replacement is realistic.**
9. **Security by default.**
10. **No speculative infrastructure.**
11. **English for development artifacts.**
12. **Localized content remains in its target language.**

### 2.2 Complexity ladder

```text
1. Static content
        ↓ only if insufficient
2. Client-side functionality
        ↓ only if insufficient
3. Edge function
        ↓ only if insufficient
4. External service / storage
        ↓ only if insufficient
5. Persistence / application capability
```

---

## 3. V1 stack

### 3.1 Core

- Astro.
- TypeScript with `strict`.
- Tailwind CSS 4.
- `@tailwindcss/vite`.
- Static generation for public content.
- `.astro` components as the primary UI unit.
- Semantic HTML and CSS first.
- Native JavaScript/TypeScript for small interactions.
- Astro Content Collections for Projects and Blog.
- Git-backed Markdown as the authoritative editorial content, with Astro Content Collections providing schema validation and content discovery.

### 3.2 React

React is **not installed initially**.

It may only be introduced through an explicitly approved Work when a concrete client-side interaction cannot reasonably be implemented with Astro and native browser APIs.

Adding React does not convert the site into an SPA.

### 3.3 Deliberately excluded from V1

- Database.
- Authentication/accounts.
- Persistent Node backend.
- General SSR.
- Microservices.
- Microfrontends.
- Storybook.
- Generic UI libraries that override Signal Editorial.
- Blog comments.
- Blog search.
- User accounts.
- Newsletter infrastructure owned by the site.
- Dynamic category/tag systems unless a real editorial need emerges.

---

## 4. Execution and deployment model

### 4.1 Static site

```text
Astro source
    ↓
astro build
    ↓
dist/
    ↓
Cloudflare Workers Static Assets
```

Public pages, Projects, Blog articles, CSS, static JS, and build assets are prerendered.

### 4.2 Dynamic capability

V1 requires one dynamic API:

```text
POST /api/contact
```

It runs in a Cloudflare Worker.

Static requests should not invoke Worker code.

Conceptual routing:

```text
page / static asset
    → Workers Static Assets

/api/*
    → Cloudflare Worker
```

Use selective worker-first routing for `/api/*`.

### 4.3 Astro Cloudflare adapter

Do not install an Astro rendering adapter while the site remains fully prerendered.

If future on-demand rendering, server islands, actions, sessions, or comparable capabilities become real requirements, make a separate architectural decision.

---

## 5. Cloudflare edge and security

V1:

- proxied DNS;
- Workers Static Assets/CDN;
- TLS/HTTPS;
- HTTP→HTTPS;
- DDoS protection;
- available managed WAF rules;
- rate limiting for sensitive endpoints;
- Turnstile;
- static caching where appropriate;
- Workers Logs for dynamic operations.

HSTS is enabled only after stable production HTTPS is verified. Do not use preload initially.

Future-only unless required:

- R2;
- Cloudflare Images;
- additional Workers for Tools;
- persistence for future applications.

---

## 6. Internal architecture

Dependency direction:

```text
pages
  ↓
modules
  ↓
entities
  ↓
shared
```

### 6.1 `pages`

Responsibilities:

- Astro routing;
- locale selection;
- high-level composition;
- route-specific metadata.

Pages remain thin.

### 6.2 `modules`

Initial domain modules:

- `home`
- `services`
- `projects`
- `blog`
- `trajectory`
- `contact`

A module may depend on entities and shared code.

A module must not directly import a sibling module.

### 6.3 `entities`

Create only real reusable domain concepts.

Initial entities:

- `project`
- `article`

Do not create entities for every noun.

### 6.4 `shared`

Contains truly cross-cutting, business-agnostic infrastructure:

- Signal Editorial UI;
- i18n;
- SEO;
- theme;
- configuration;
- focused helpers.

`shared` cannot import `entities`, `modules`, or `pages`.

---

## 7. Dependency rules

Allowed:

```text
pages    → modules, entities, shared
modules  → entities, shared
entities → shared
shared   → generic external dependencies
```

Forbidden:

```text
shared   → entities/modules/pages
entities → modules/pages
modules  → sibling modules
frontend → worker secrets/provider SDKs
```

### 7.1 Imports and public APIs

- Avoid deep imports that cross architectural boundaries.
- Prefer configured aliases across layers.
- Relative imports are acceptable inside the same local boundary when clearer.
- Do not create `index.ts` everywhere.
- Create a public API only when a boundary is genuinely consumed externally.
- Avoid indiscriminate `export *`.

### 7.2 Enforcement

Use existing ESLint/TypeScript capabilities first.

Do not add a dedicated architecture dependency unless existing tooling is demonstrably insufficient.

---

## 8. Proposed V1 structure

```text
/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── _headers
│   └── _redirects
│
├── src/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── servicios/
│   │   ├── proyectos/
│   │   ├── blog/
│   │   ├── trayectoria.astro
│   │   ├── contacto.astro
│   │   ├── en/
│   │   ├── ui.astro
│   │   └── 404.astro
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── ProjectLayout.astro
│   │   └── ArticleLayout.astro
│   │
│   ├── modules/
│   │   ├── home/
│   │   ├── services/
│   │   ├── projects/
│   │   ├── blog/
│   │   ├── trajectory/
│   │   └── contact/
│   │
│   ├── entities/
│   │   ├── project/
│   │   └── article/
│   │
│   ├── shared/
│   │   ├── ui/
│   │   ├── i18n/
│   │   ├── seo/
│   │   ├── theme/
│   │   ├── config/
│   │   └── lib/
│   │
│   ├── content/
│   │   ├── pages/
│   │   │   ├── es/
│   │   │   └── en/
│   │   ├── projects/
│   │   │   ├── es/
│   │   │   └── en/
│   │   └── blog/
│   │       ├── es/
│   │       └── en/
│   │
│   ├── content.config.ts
│   ├── assets/
│   │   ├── brand/
│   │   ├── organizations/
│   │   ├── projects/
│   │   ├── blog/
│   │   └── editorial/
│   └── styles/
│       └── global.css
│
├── worker/
│   ├── index.ts
│   ├── routes/
│   │   └── contact.ts
│   └── adapters/
│       └── resend.ts
│
├── tests/
│   ├── unit/
│   └── e2e/
├── astro.config.mjs
├── wrangler.jsonc
├── tsconfig.json
└── package.json
```

This is a V1 guide, not a requirement to create empty folders ahead of real work.

---

## 9. Component architecture

### 9.1 Shared UI

Signal Editorial primarily lives in `src/shared/ui/`.

Possible organization:

```text
shared/ui/
├── primitives/
├── patterns/
└── layout/
```

Shared patterns may include:

- Button.
- Tag.
- Logo.
- IconLink.
- ThemeToggle.
- LanguageSwitcher.
- Header.
- Footer.
- CTASection.
- LogoStrip.
- CornerLine.
- Container.
- Section.

### 9.2 Domain UI

Examples:

```text
entities/project/ui/ProjectCard.astro
entities/article/ui/ArticleCard.astro
modules/blog/ui/ArticleHeader.astro
modules/contact/ui/ContactForm.astro
```

### 9.3 Extraction rule

Extract/promote when a component:

- repeats;
- has behavior;
- owns accessibility rules;
- represents a stable design pattern;
- materially reduces maintenance.

Do not componentize every markup fragment.

---

## 10. Tailwind and tokens

Tailwind CSS 4 is CSS-first.

- `src/styles/global.css` + `@theme` are the token foundation.
- Do not add Tailwind 3 patterns.
- Do not create `tailwind.config.*` unless a concrete future requirement needs it.
- Do not hardcode a value when an approved semantic token exists.
- Avoid arbitrary values when a system token already solves the need.

`02-design-system-signal-editorial.md` is the visual source of truth.

---

## 11. Theme system

First visit:

```text
light
```

Do not automatically switch to Dark based on OS preference.

User selection persists locally.

Apply stored preference early enough to avoid visible theme flashing.

Theme and tone are independent:

```text
theme = light | dark
tone  = default | inverse
```

No `LightButton` / `DarkButton` duplication.

The selected global theme controls the predominant site surface: Light remains predominantly light and Dark remains predominantly dark. Section tone is an intentional local contrast exception, not a systematic alternating rhythm. ThemeToggle is a compact icon-based control with accessible naming, state communication, keyboard operation, persistence, and synchronization across rendered toggles.

---

## 12. Internationalization

### 12.1 Locales

- `es`: default.
- `en`: secondary.

### 12.2 Routes

Spanish has no prefix:

```text
/
/servicios
/servicios/construccion-productos
/servicios/acompanamiento-producto
/servicios/soluciones-web
/servicios/formacion
/proyectos
/proyectos/ai-product-builder
/proyectos/soluciones-web
/proyectos/[slug]
/blog
/trayectoria
/contacto
```

English:

```text
/en/
/en/services
/en/projects
/en/projects/ai-product-builder
/en/projects/web-solutions
/en/blog
/en/trajectory
/en/contact
```

Individual service/project slugs may be localized.

Blog uses `blog` in both locales.

### 12.3 No automatic language redirect

`/` serves Spanish.

Do not redirect based on browser language.

### 12.4 Route registry

Locale equivalents live in a central typed semantic route registry.

It drives:

- navigation;
- LanguageSwitcher;
- canonical;
- hreflang;
- breadcrumbs;
- internal links where appropriate.

Do not build English routes through fragile string replacement.

The registry must expose the accessible primary-navigation destinations and their hierarchy. `/servicios` and `/proyectos` remain valid indexable routes, but navigation dropdowns/disclosures link directly to their child destinations. Desktop uses accessible dropdown/disclosure behavior; mobile provides the equivalent disclosure/accordion behavior.

### 12.5 International SEO

- `hreflang="es"`.
- `hreflang="en"`.
- self-referencing canonical per localized page.
- no `es-419` hreflang.
- no `x-default` in V1.

### 12.6 Content pairing

Project and Blog entries use stable semantic IDs independent of localized slug.

---

## 13. Content architecture

### 13.1 Approved Spanish copy

Approved Spanish content in `01-copy-master.md` must not be rewritten by agents unless an active Work authorizes editorial changes/localization.

### 13.2 Page content

Long-form page copy may live outside presentation components:

```text
src/content/pages/es/
src/content/pages/en/
```

Locale variants should satisfy equivalent typed contracts.

### 13.3 Shared UI strings

Reusable labels/navigation/system messages live in:

```text
src/shared/i18n/
```

### 13.4 Projects

Use Astro Content Collections.

Indicative model:

```text
Project
├── projectId
├── locale
├── slug
├── title
├── portfolios[]
├── evidenceContexts[]
├── client / projectType
├── sector
├── role
├── description
├── featured
├── portfolio
├── media
├── externalLink
└── body
```

`projectId` pairs ES and EN entries.

V1 has exactly two primary project portfolios: `ai-product-builder` and `soluciones-web`. `evidenceContexts` may distinguish `construidos-con-ia` from `experiencia-de-producto` inside AI Product Builder. A project may belong to both primary portfolios when supported by its evidence, while its canonical case remains singular.

### 13.5 Blog

Use a separate Astro Content Collection.

Initial authoring format: local Markdown.

Do not install MDX by default. Add MDX only through an explicit Work if real articles require embedded interactive components.

Indicative model:

```text
Article
├── articleId
├── locale
├── slug
├── title
├── description
├── publishedAt
├── updatedAt?
├── tags
├── cover?
├── draft
└── body
```

Rules:

- `articleId` pairs localized versions.
- `slug` may differ by locale.
- draft articles are excluded from production index, RSS, and sitemap.
- `publishedAt` is required for published entries.
- `updatedAt` is optional and used only for meaningful updates.
- tags are metadata in V1; they do not require dedicated tag pages.

### 13.6 Repository-backed editorial architecture

V1 editorial content is authored and published through the repository:

- Projects use Markdown entries under `src/content/projects/es/`.
- Blog uses Markdown entries under `src/content/blog/es/`.
- Astro Content Collections provide the schema, validation, and content discovery layer.
- Git remains the durable source of truth and the publishing mechanism through the normal build and deployment flow.

Public routes use reusable Astro templates to render collection entries. Home, Services, Trajectory, routing, design-system components, and general UI remain code-managed. V1 does not require a CMS interface, `/admin` route, OAuth flow, or separate editorial backend.

A future CMS may be considered only if a concrete non-technical editorial requirement emerges. Future CMS compatibility is not a V1 acceptance criterion and must not introduce a parallel content store.

### 13.7 Blog publishing

V1 must not expose a primary-nav Blog link that leads to an empty published index.

At least one approved published article is required before production navigation exposes Blog.

---

## 14. Technical SEO

Centralize SEO in layouts/helpers.

V1 includes:

- titles/descriptions;
- canonical;
- hreflang;
- Open Graph;
- social metadata;
- sitemap;
- robots;
- breadcrumbs;
- redirects;
- structured data.

Structured-data types:

- `WebSite`;
- `Person`;
- `ProfilePage`;
- `BreadcrumbList`;
- `Service` when valid;
- `Blog`;
- `BlogPosting`.

Do not add `Organization` unless the source-of-truth decision changes.

### 14.1 Blog SEO

Blog index:

- canonical;
- ES/EN hreflang where counterpart exists;
- `Blog` structured data;
- visible index content.

Article:

- canonical;
- reciprocal hreflang only when localized counterpart exists;
- `BlogPosting`;
- Open Graph article metadata;
- publication/update dates;
- article cover metadata when available.

### 14.2 RSS

V1 includes an RSS feed for published Blog content.

The implementation may choose one feed per locale if that produces clearer localized output.

RSS must exclude drafts.

---

## 15. Assets

Keep in repo/build initially:

- logo/isotipo;
- favicon;
- icons;
- Signal Editorial assets;
- stable small images;
- project/blog media that does not create problematic repository/build weight.

R2 is future-ready, not required.

Cloudflare Images is future-ready, not required.

---

## 16. Contact — first dynamic capability

Flow:

```text
ContactForm.astro
    ↓
client UX validation
    ↓
Cloudflare Turnstile
    ↓
POST /api/contact
    ↓
server validation
    ↓
ContactService
    ↓
MailProvider
    ↓
ResendAdapter
    ↓
Resend
```

Indicative contract:

```ts
type ContactNeed =
  | "product-building"
  | "product-advisory"
  | "web-solutions"
  | "training";

interface ContactSubmission {
  submissionId: string;
  name: string;
  email: string;
  need: ContactNeed;
  message?: string;
  locale: "es" | "en";
  turnstileToken: string;
  website?: string;
}
```

Reference limits:

- name: 100 chars;
- email: 254 chars;
- message: 3000 chars;
- small explicit request-body limit.

Server validation is mandatory.

Resend remains behind:

```text
ContactService → MailProvider → ResendAdapter
```

UI never imports Resend.

No contact database in V1.

---

## 17. Security

### 17.1 Secrets

At minimum:

```text
RESEND_API_KEY
TURNSTILE_SECRET_KEY
```

Never expose them to frontend or Git.

Use Cloudflare Secrets in deployed environments.

### 17.2 Rate limiting

`/api/contact` has rate limiting from V1.

Calibrate thresholds during implementation/staging.

### 17.3 Headers

Policy includes:

- `X-Content-Type-Options`;
- `Referrer-Policy`;
- `Permissions-Policy`;
- `Content-Security-Policy`.

### 17.4 CSP

Progression:

```text
Report-Only
→ validate theme, Turnstile, analytics, fonts, images
→ enforcement
```

Final CSP must permit only real dependencies.

### 17.5 Errors/logging

Public errors never expose stack, secrets, provider internals, or operational detail.

Do not log unnecessary PII.

---

## 18. Analytics and observability

V1:

- Cloudflare Web Analytics.
- Microsoft Clarity.
- Google Search Console.
- Workers Logs for dynamic operations.

Clarity consent behavior must account for applicable regional requirements without overbuilding a consent platform.

PostHog is deferred until real product analytics/funnel needs exist.

---

## 19. Testing and quality

### 19.1 TypeScript

`strict`.

Avoid `any` unless concretely justified.

### 19.2 Formatting/lint

- Prettier.
- Astro formatting support.
- Tailwind plugin when appropriate.
- ESLint for JS/TS/Astro and dependency boundaries.

### 19.3 Unit tests

Use Vitest selectively for real logic:

- route registry;
- locale mapping;
- content helpers;
- project/article schema helpers;
- Blog filtering/sorting if logic exists;
- contact validation;
- future deterministic tools.

No artificial coverage target for static markup.

### 19.4 E2E

Playwright critical flows include:

- ES navigation.
- EN navigation.
- LanguageSwitcher.
- Light first visit.
- Dark persistence.
- mobile navigation.
- Project routes.
- Blog index and article route.
- draft exclusion expectations where testable.
- RSS availability.
- 404.
- contact submission.
- canonical/hreflang representative checks.

### 19.5 Accessibility

Use axe with Playwright plus manual review:

- keyboard;
- focus;
- headings;
- alt;
- reduced motion;
- contrast;
- reading order;
- article code/table overflow.

### 19.6 Visual regression

Start with:

- `/ui`;
- Home;
- representative Blog index/article;
- representative desktop/mobile states.

Avoid mass snapshots without value.

---

## 20. Development language policy

The repository uses English for:

- technical Markdown documentation;
- AGENTS instructions;
- OpenCode/Nerv prompts;
- Work proposals;
- Task descriptions;
- Review/Close summaries;
- code and identifiers;
- comments;
- tests;
- configuration;
- commit messages.

Localized website copy remains in its approved target language.

External Skills never override this policy or the project sources of truth.
