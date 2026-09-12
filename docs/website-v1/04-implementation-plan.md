# Edhutech — Implementation Plan

> Version 1.2 · September 9, 2026
> Status: V1 implementation plan for execution governed with Nerv 0.3.1.  
> Development language: English. Approved localized website copy keeps its target language.

---

## 1. Purpose

This document defines **the order in which Edhutech V1 is built, the dependencies between outcomes, and what must be true before moving forward or publishing**.

It is not a list of pre-created Nerv Work Items.

```text
V1 objective
→ phases
→ expected outcomes
→ dependencies
→ exit gates
→ release gate
→ launch
```

Nerv uses the plan to propose the next coherent Work from the real repository state.

---

## 2. Sources of truth

1. `01-copy-master.md` — content and editorial architecture.
2. `02-design-system-signal-editorial.md` — visual system.
3. `03-technical-architecture.md` — technical architecture.
4. `04-implementation-plan.md` — execution sequence.

The plan does not authorize rewriting approved copy, redesigning Signal Editorial, or changing architecture for local convenience.

If implementation discovers a persistent product/design/architecture decision:

```text
update the correct source of truth
→ review consistency
→ continue execution
```

---

## 3. Repository and agent language

All development work is performed in English:

- prompts sent to OpenCode/Nerv;
- Work proposals;
- Tasks;
- Reviews;
- AGENTS rules;
- technical documentation;
- code/comments/tests/config;
- commit messages.

Spanish remains valid only where it is approved localized website content.

Agents must not translate or rewrite approved Spanish copy unless the active Work explicitly authorizes localization.

---

## 4. V1 objective

Build, validate, and publish the new **Edhutech** website as the professional presence of **Edhú Nuñez — AI Product Builder**, using the approved editorial scope, Signal Editorial, Astro, the Blog, and the defined technical architecture.

V1 is complete when:

- approved content has functional representation;
- Spanish and English launch experiences exist;
- Light is the first-visit default and Dark persists when selected;
- core project cases are navigable and evidence-based;
- Blog index/article architecture is live and at least one approved article is published before Blog is presented as published editorial content;
- contact works end to end;
- Release Gate is passed;
- staging is approved before production;
- relevant legacy URLs have 301 mappings;
- production is available at `edhutech.com`;
- basic observability is active.

---

## 5. V1 scope

### 5.1 Public routes

Spanish:

```text
/
├── /servicios
│   ├── /servicios/construccion-productos
│   ├── /servicios/acompanamiento-producto
│   ├── /servicios/soluciones-web
│   └── /servicios/formacion
├── /proyectos
│   ├── /proyectos/ai-product-builder
│   ├── /proyectos/soluciones-web
│   └── /proyectos/[slug]
├── /productos
│   └── /productos/nerv
├── /blog
│   └── /blog/[slug]
├── /sobre-mi
└── /contacto
```

English equivalents live under `/en/`.

Internal/support routes:

```text
/ui
/404
```

Also included:

- RSS for published Blog content.

### 5.2 Capabilities

- reusable Signal Editorial system;
- responsive;
- Light/Dark;
- ES/EN;
- typed semantic route registry;
- technical SEO;
- agreed structured data;
- Projects Content Collection;
- Blog Content Collection;
- RSS;
- Contact form;
- Turnstile;
- `/api/contact` Worker;
- Resend;
- Cloudflare edge/security;
- Cloudflare Web Analytics;
- Microsoft Clarity;
- Search Console;
- testing/QA;
- staging/preview;
- 301 migration;
- production launch.

### 5.3 Out of V1

- Database.
- Authentication/accounts.
- Public Tools.
- Quote/calculator tools.
- PostHog.
- R2 unless real media needs emerge.
- Cloudflare Images unless real need emerges.
- React unless explicitly approved for a concrete interaction.
- General SSR.
- Storybook.
- Blog comments.
- Blog search.
- Newsletter infrastructure.
- Blog tag/category archive pages unless a real need is approved.

---

## 6. V1 content

### 6.1 Copy

Approved Spanish copy from `01-copy-master.md` is implemented without automatic rewriting.

English is a deliberate localization preserving:

- intent;
- hierarchy;
- meaning;
- direct professional tone;
- page structure.

English localization must not silently change the Spanish source.

### 6.2 Required projects

The V1 project inventory is fixed for F5 and is editorially READY in `01-copy-master.md`.

AI Product Builder:

- Nerv.
- Grupo Romero.
- LetyMind.
- FIM+.
- Nutri H — Inventario.

Web:

- FIM+.
- Nutri H — Ecommerce.
- NeoDoctor.
- Tachyon.

Nutri H Ecommerce and Nutri H Inventario are separate cases. MIG is permanently removed from the V1 inventory. No additional project case is part of F5 unless a later approved change updates the Copy Master and this plan.

AI Product Builder evidence is organized into two contexts:

- Construidos con IA: Nerv and Nutri H — Inventario.
- Experiencia de producto: LetyMind, FIM+, Grupo Romero, and NeoDoctor.

FIM+ is also present in Soluciones web. NeoDoctor is also present in Soluciones web when the relevant web implementation context is shown. A project may appear in multiple relevant contexts without duplicating its canonical case.

### 6.3 Blog launch content

Blog system is a V1 feature.

The exact initial editorial set is not predetermined here.

Production requirements:

- Blog routes and content remain active while Blog is excluded from primary navigation;
- at least one approved published article before Blog is presented as published editorial content;
- draft content remains excluded;
- article claims must be supportable;
- final Blog index copy and first article copy require editorial approval rather than agent invention.

---

## 7. Implementation sequence

The current implementation sequence is superseded by these bounded next steps after documentation alignment:

```text
F0 Repository & Foundation
        ↓
F1 Signal Editorial UI System
        ↓
F2 Application Shell
        ↓
F3 Home
        ↓
F4 Services
        ↓
Corrective Work 1 — Project information architecture + Header navigation
        ↓
Corrective Work 2 — Theme semantics + compact ThemeToggle
        ↓
 F5 Work 2 — Approved project cases and [slug]
         ↓
 F6 — Spanish Blog
        ↓
F7 Trajectory & Contact
        ↓
F8 English Localization
        ↓
F9 Quality, SEO & Security
        ↓
F10 Production Infrastructure & Staging
        ↓
F11 Migration & Launch
```

The later integrated Signal Editorial visual refinement/audit runs after the main Spanish structural pages are complete and before English localization where appropriate. It is not part of the two corrective Works or F5 Work 2.

A phase may produce one or several Works.

Do not pre-materialize the full roadmap.

---

# F0 — Repository & Foundation

## Objective

Establish the Astro repository and technical foundation.

## Status

Completed before this revision.

Foundation includes:

- Astro + TypeScript strict;
- Tailwind CSS 4 with `@tailwindcss/vite`;
- modular structure;
- formatting/lint/test tooling;
- initial Content Collection configuration;
- minimal Wrangler Static Assets setup.

A separate completed Work also established repository development guardrails.

---

# F1 — Signal Editorial UI System

## Objective

Turn Signal Editorial into real reusable tokens/components before page-scale implementation.

## Scope

- semantic color tokens;
- typography;
- Light/Dark;
- predominantly site-wide Light/Dark semantics with intentional inverse exceptions;
- logo;
- Button;
- links;
- tags/metadata;
- Container;
- Section;
- Header;
- Footer;
- LocaleIndicator (display-only locale context);
- compact icon-based ThemeToggle with accessible state;
- CTA pattern;
- service/project cards;
- Blog `ArticleCard`;
- representative `ArticleHeader`/long-form primitives needed to validate the system;
- `/ui`;
- accessible desktop dropdown/disclosure and mobile navigation patterns;
- responsive;
- interactive states;
- reduced motion.

## Dependencies

F0 complete.

## Exit gate

- `/ui` renders real components.
- Light/Dark work.
- default/inverse work without duplication.
- selected theme keeps the predominant site surface consistent; inverse is not used as a systematic section rhythm.
- ThemeToggle remains compact, accessible, persistent, and synchronized.
- keyboard/focus behavior is usable.
- Home patterns are supportable.
- Blog long-form patterns are represented sufficiently to avoid later visual redesign.
- initial visual approval against Signal Editorial.

---

# F2 — Application Shell

## Objective

Implement cross-cutting capabilities used by every route.

## Scope

- `BaseLayout`.
- global Header/Footer.
- base ES/EN routing.
- typed semantic route registry.
- LocaleIndicator displays the current locale context.
- theme persistence and early bootstrap.
- SEO helpers/layout.
- canonical.
- hreflang foundation.
- Open Graph defaults.
- 404.
- sitemap foundation.
- robots foundation.
- structured-data foundation.
- Blog route IDs in route registry.

## Exit gate

- ES and EN test routes use the same shell.
- Light is first-visit default.
- Dark persists.
- route switching uses semantic registry.
- canonical/hreflang share route data.
- Blog routes are represented without hardcoded URL replacement.
- 404 works.

---

# F3 — Home

## Objective

Build the main Spanish experience and validate content + design + architecture together.

## Scope

Approved Home order:

```text
Header
→ Hero
→ Organizations
→ Producto, tecnología y negocio
→ Services
→ Selected Projects
→ CTA
→ Footer
```

Approved Spanish primary navigation is **Servicios**, **Proyectos**, **Productos**, **Sobre mí**, and the **Conversemos** CTA. ES/EN remains a utility language control. Blog routes and content remain active but Blog is excluded from primary navigation.

Selected projects remain:

- Nerv.
- Grupo Romero.
- LetyMind.

## Exit gate

- approved Spanish copy is not materially rewritten;
- responsive desktop/mobile;
- Light/Dark;
- CTA/navigation work;
- Blog nav target may remain non-production/hidden only until Blog publishing gate is satisfied;
- visual quality becomes reference for later pages.

---

# F4 — Services

## Objective

Complete the Spanish commercial journey.

Routes:

```text
/servicios
/servicios/construccion-productos
/servicios/acompanamiento-producto
/servicios/soluciones-web
/servicios/formacion
```

## Exit gate

- all routes exist;
- approved copy preserved;
- relevant prices/modalities are correctly represented;
- project/contact linking works;
- responsive and themes complete.

---

# Corrective Work 1 — Project Information Architecture + Header Navigation

## Boundary

Correct the Spanish project portfolio taxonomy and route registry, then expose direct destinations through accessible desktop dropdown/disclosure navigation and equivalent mobile disclosure/accordion navigation.

## In scope

- replace `/proyectos/producto-ux-ia` with `/proyectos/ai-product-builder`;
- preserve `/proyectos` and `/servicios` as valid indexable routes;
- define AI Product Builder contexts: Construidos con IA and Experiencia de producto;
- keep Soluciones web as the second primary project portfolio;
- allow relevant project references in more than one context without duplicating canonical cases;
- update route registry, navigation labels, internal links, breadcrumbs, and route-aware SEO references;
- expose direct service destinations for Producto, Acompañamiento, Soluciones, and Formación;
- expose direct project destinations for AI Product Builder and Soluciones web;
- migrate only links whose real destination exists;
- preserve Acompañamiento as a service, not a third project portfolio.

## Out of scope

- project case implementation and `[slug]` generation;
- CMS;
- broad visual redesign or geometric refinement;
- theme semantics or ThemeToggle changes;
- English project entries or localization.

## Exit gate

- Every primary-navigation child points to the approved real route.
- Desktop dropdown/disclosure navigation and mobile disclosure/accordion navigation are keyboard accessible and expose correct names, expanded states, focus order, and destinations.
- `/proyectos/ai-product-builder` replaces the old portfolio concept in all source-driven navigation and route references.
- `/proyectos` and `/servicios` remain indexable routes.
- No third Product Advisory portfolio is introduced.

---

# Corrective Work 2 — Theme Semantics + Compact ThemeToggle

## Boundary

Align global theme behavior with the true Light/Dark site-wide semantics and reduce ThemeToggle visual hierarchy without performing the broader Signal Editorial refinement.

## In scope

- Light remains predominantly light and Dark predominantly dark;
- inverse is used only as an intentional local exception;
- compact icon-based ThemeToggle;
- accessible name and state communication;
- keyboard/focus behavior, persistence, and synchronization.

## Out of scope

- geometric composition refinement;
- general page redesign;
- navigation IA or CMS;
- English localization.

---

# F5 — Projects System & Cases

## Proposed Work 2 — Approved Project Cases

This is the final implementation proposal for **F5 Work 2**. It is not a materialized Nerv Work and must not be executed until explicitly approved. The editorial source is `01-copy-master.md`; implementation must not invent or rewrite project copy.

F5 Work 2 depends on Corrective Work 1 for the final portfolio route and navigation contract. It does not include the corrective navigation or theme changes.

## Objective

Build the reusable Project content system and populate the V1 portfolio.

## System

- Project Content Collection.
- Extend the existing Project Content Collection rather than creating a parallel project model.
- validated schema.
- stable `projectId`.
- Project entity.
- ProjectCard.
- ProjectLayout.
- flexible, content-driven project-detail composition that renders only supported sections;
- text-first Signal Editorial case presentation; media/gallery remains optional and must not block publication.
- two primary portfolio routes: `/proyectos/ai-product-builder` and `/proyectos/soluciones-web`;
- static `/proyectos/[slug]` generation from Spanish project entries;
- project-specific canonical metadata, SEO, and `BreadcrumbList`;
- Spanish-only hreflang until F8; no fabricated English project entries;
- content-driven detail routing using stable `projectId` and localized slug data;
- Home project links migrated only to real case routes;
- eligible F4 project references migrated only when the corresponding real case exists;
- one FIM+ entry consumed by both portfolio categories;
- relevant multi-context references, including NeoDoctor in AI Product Builder and Soluciones web, without duplicating its canonical case;
- distinct Nutri H Ecommerce and Nutri H Inventario entries and routes.

## Minimum cases

- Nerv.
- Grupo Romero.
- LetyMind.
- FIM+.
- Nutri H Ecommerce.
- Nutri H Inventario.
- NeoDoctor.
- Tachyon.

## Exit gate

- Project data comes from Content Collections.
- The existing collection is extended with all eight Spanish READY cases and no MIG entry.
- no duplicated metadata across routes.
- Home/portfolios consume the same structured source.
- `/proyectos/[slug]` statically generates one real route for each approved Spanish case.
- FIM+ resolves as one stable project identity in both categories.
- Nutri H Ecommerce and Nutri H Inventario resolve as distinct project identities with clearly distinct Spanish slugs.
- detail composition omits unsupported sections instead of rendering filler content.
- Home and eligible F4 references point only to real case routes.
- each case has project-specific canonical/SEO data and a valid `BreadcrumbList`.
- hreflang is Spanish-only until F8 and no fabricated English entries are published.
- no invented impact.
- stable routes/slugs.
- text-first content remains complete without media.
- responsive Light/Dark presentation works on desktop and mobile.
- keyboard, focus, semantic structure, labels, link names, contrast, reduced motion, and non-color-only states meet the V1 accessibility expectations.

## Proposed Tasks

### Task 1 — Implement the approved project cases

**Objective:** Extend the existing project collection and build the static Spanish project index, category views, and detail routes for all eight approved cases.

**Implementation approach:** Use the approved `projectId` and Spanish localized slugs from the Copy Master. Keep project data in the collection, keep pages light, compose through project modules/entities, and use a flexible detail layout driven by available case sections. Keep external links limited to the explicitly approved URLs.

**Expected touchpoints:** `src/content/projects`, project schema and entity helpers, project pages/routes, project detail modules, Home/F4 project references, SEO and breadcrumb helpers, and focused project tests.

**Acceptance criteria:**

- All eight approved cases render from the existing Project Content Collection.
- The portfolio membership is exactly AI Product Builder: Nerv, Grupo Romero, LetyMind, FIM+, Nutri H — Inventario, and NeoDoctor; and Soluciones web: FIM+, Nutri H — Ecommerce, NeoDoctor, Tachyon.
- FIM+ is represented by one `projectId` and one case identity in both categories.
- Nutri H Ecommerce and Nutri H Inventario use separate `projectId` values, names, content, and Spanish slugs.
- MIG is absent from the V1 project inventory and generated routes.
- Spanish project detail routes are statically generated at `/proyectos/[slug]`.
- Detail pages render only supported editorial sections and remain credible without media.
- Home and eligible F4 references link only to real generated case routes.
- Canonical, SEO, and `BreadcrumbList` data are specific to each project; hreflang is Spanish-only until F8.
- No English project entry, fabricated evidence, screenshot, metric, outcome, or external URL is added.
- Light/Dark, responsive behavior, and accessibility requirements are met.

**Targeted validation:** Run focused project schema, inventory, route, and localized-slug tests; inspect generated routes and source data; verify internal and approved external links; perform responsive/theme/accessibility checks on representative detail pages.

## Work-level acceptance criteria

- The eight Copy Master cases are implemented without material copy changes.
- The project system supports both category listing and content-driven individual case routes without duplicated project metadata.
- Every approved case is reachable from its intended category and has a stable Spanish detail URL.
- The result is text-first, responsive, Light/Dark, accessible, and consistent with Signal Editorial.
- No unsupported project claim or unapproved external link is published.

## Full validation

- `npm run format:check`
- `npm run lint`
- `npm run check`
- `npm test`
- `npm run build`
- Manual route/content audit for all eight cases, both category routes, Home references, F4 references, canonical/SEO/BreadcrumbList output, Spanish-only hreflang, responsive Light/Dark behavior, keyboard/focus behavior, and reduced-motion behavior.

---

# F6 — Spanish Blog

## Objective

Build a static, scalable Spanish Blog that supports Edhutech's editorial/SEO positioning through Git-backed Markdown and Astro Content Collections, without introducing a CMS backend or application data complexity.

## Part A — Content model

- Blog-owned Article content model; no `article` entity is created until a real reusable entity need is approved.
- Blog Content Collection.
- validated schema.
- stable `articleId`.
- locale.
- localized slug.
- title.
- description.
- `publishedAt`.
- optional `updatedAt`.
- tags as metadata.
- optional cover.
- `draft`.
- Markdown body.

Blog entries are authored under `src/content/blog/es/*.md`. The Blog index discovers collection entries automatically, and one reusable `/blog/[slug]` route renders each published article. Git commits trigger the normal static build and deployment flow.

Do not install MDX unless a separate approved Work demonstrates a real need.

## Part B — Routes and UI

```text
/blog
/blog/[slug]
/en/blog
/en/blog/[slug]
```

- Blog index.
- ArticleLayout.
- ArticleCard.
- ArticleHeader.
- long-form prose.
- code blocks.
- figures/captions.
- responsive tables.
- related articles only if simple and useful.
- contextual CTA where appropriate.

## Part C — SEO/distribution

- canonical.
- reciprocal hreflang when a localized counterpart exists.
- Open Graph article metadata.
- `Blog`.
- `BlogPosting`.
- sitemap inclusion.
- draft exclusion.
- RSS.

## Part D — Initial content gate

The system must support approved content, but the agent must not invent final Blog editorial copy.

Before Blog is presented as published editorial content:

- at least one article is approved and published;
- `/blog` is not an empty page;
- Blog index visible copy is approved.

## Dependencies

F2 shell is required. F1 long-form patterns should be stable. F5 must be complete before Blog implementation begins. Blog must not duplicate Project domain concepts.

## Exit gate

- published articles generate statically;
- drafts do not appear in index/RSS/sitemap;
- article page is accessible and readable in Light/Dark;
- long-form responsive behavior works;
- RSS is valid/available;
- SEO metadata and BlogPosting data reflect visible content;
- no database, separate application backend, comments, or search were added.

---

# F7 — About & Contact

## Objective

Complete Spanish credibility and conversion flows.

### About

`/sobre-mi` according to Copy Master.

### Contact

```text
ContactForm
→ validation
→ Turnstile
→ /api/contact
→ server validation
→ Resend
```

## Exit gate

- about content matches source;
- Contact works client/server;
- Turnstile server verification;
- Resend server-only;
- real staging/test email received;
- Reply-To uses visitor email;
- retries are handled predictably;
- public errors leak no sensitive information.

---

# F8 — English Localization

## Objective

Complete English V1 without duplicating UI/application structure.

## Scope

- Home.
- Services.
- Projects and all launch cases.
- Blog index UI.
- each Blog article that has an approved English counterpart.
- Trajectory.
- Contact.
- navigation/global UI.
- metadata.
- form states.
- alt/accessibility labels.

### Blog localization rule

A Spanish article does not need a fake English page merely to satisfy routing symmetry.

If an English counterpart is not approved:

- no fabricated translation;
- no reciprocal hreflang to a nonexistent article.

The Blog index itself exists in both locales.

## Exit gate

- all required site routes have correct English counterparts;
- LocaleIndicator is semantic and display-only;
- no runtime machine translation;
- reciprocal hreflang where counterpart exists;
- Contact works from `/en/contact`;
- Blog locale behavior is correct.

---

# F9 — Quality, SEO & Security

## Objective

Run the integrated final quality gate before production-like staging approval.

### Code

- format check.
- lint.
- Astro check.
- relevant unit tests.
- production build.
- dependency-boundary checks.

### Functional

- ES navigation.
- EN navigation.
- Blog navigation/index/article.
- LocaleIndicator.
- Light default.
- Dark persistence.
- mobile navigation.
- Projects.
- RSS.
- 404.
- Contact.
- critical links.

### Accessibility

- axe representative pages;
- no unresolved critical/serious issues without explicit approval;
- keyboard;
- focus;
- headings;
- alt;
- reduced motion;
- contrast;
- touch targets;
- article code/table behavior.

### SEO

- title/description;
- canonical;
- hreflang;
- sitemap;
- robots;
- Open Graph;
- structured data;
- Blog/BlogPosting;
- breadcrumbs;
- internal links;
- RSS;
- draft exclusion.

### Security

- secrets;
- Turnstile;
- rate limiting;
- WAF preparation;
- headers;
- CSP validation;
- HTTPS requirements.

### Visual

- `/ui`;
- Home;
- representative service/project;
- Blog index/article;
- desktop/mobile;
- Light/Dark.

---

# F10 — Production Infrastructure & Staging

## Objective

Deploy a production-like candidate and validate real infrastructure.

### Cloudflare

- Workers Static Assets.
- selective `/api/*`.
- custom 404.
- secrets.
- staging hostname.
- TLS.
- WAF.
- rate limiting.
- logs.

### Resend / Turnstile

- verified sender/domain.
- restricted key.
- real end-to-end contact.
- correct Turnstile environment.

### Analytics

- Cloudflare Web Analytics.
- Clarity with appropriate consent behavior.

### SEO

- prevent accidental staging indexation.
- verify Blog pages/RSS from real deployment.

## Exit gate

- staging URL works;
- complete experience reviewed;
- contact works;
- Blog works;
- RSS works;
- no secret leakage;
- security basics active;
- logs are useful without unnecessary PII;
- CSP reflects actual dependencies;
- human staging approval.

---

# F11 — Migration & Launch

## Objective

Move `edhutech.com` from the previous site to V1 safely.

### A. URL inventory and redirects

- inventory relevant WordPress URLs;
- map equivalents;
- define 301;
- avoid redirecting unrelated pages blindly to Home.

### B. Pre-launch

- final build;
- critical suite;
- ES/EN;
- Light/Dark;
- Projects;
- Blog;
- RSS;
- Contact;
- metadata;
- sitemap;
- robots;
- production indexing state;
- DNS plan.

### C. Launch

- deploy production;
- attach `edhutech.com`;
- verify HTTPS;
- smoke tests;
- 301;
- form;
- Blog;
- RSS;
- analytics.

### D. Search

- Search Console;
- sitemap submission;
- indexation review.

### E. Post-launch

- logs/errors;
- contact delivery;
- Blog crawl/indexation;
- Core Web Vitals;
- traffic;
- HSTS only after HTTPS stability.

---

## 8. Main dependency chain

```text
Foundation
   ↓
UI System
   ↓
Application Shell
   ↓
Home
   ↓
Services
   ↓
Projects
   ↓
Blog
   ↓
Trajectory + Contact
   ↓
English
   ↓
Integrated Quality
   ↓
Staging
   ↓
Migration + Production
```

Some implementation overlap is allowed when a smaller coherent Work is technically better, but exit gates and dependencies still apply.

---

## 9. Content and assets

### Copy

- Spanish approved content first where page copy already exists.
- English complete before launch where required.
- no automatic rewriting.

### Projects

A case requires sufficient evidence:

- screenshots;
- logos when usable;
- links;
- public repos when relevant;
- prototypes;
- verifiable outcome evidence.

No invented metrics.

### Blog

An article requires:

- approved title/body;
- publish date;
- supportable claims;
- relevant links/references when needed;
- image/cover only when useful.

Do not create filler articles simply to satisfy the route.

---

## 10. Testing during execution

Quality is continuous.

Typical Work validation:

```text
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

Add focused E2E/visual/accessibility checks when the Work changes behavior that needs them.

A Work is not complete merely because code compiles.

---

## 11. Visual validation sequence

```text
/ui
→ Home
→ repeated patterns
→ Blog long-form
→ remaining pages
→ regression baseline
```

F1 must include enough Blog reading patterns that later Blog implementation does not require redesigning Signal Editorial.

---

## 12. Release Gate V1 — Balanced

Blocking conditions are objective product/quality/security/design issues. Score metrics are targets, not artificial blockers.

### 12.1 Code — blocking

- format passes;
- lint has no blocking errors;
- Astro check passes;
- production build passes;
- relevant tests pass;
- no known major architecture-boundary violations.

### 12.2 Functional — blocking

- V1 routes work;
- ES works;
- EN works;
- LocaleIndicator displays the current locale;
- Light default works;
- Dark persists;
- mobile navigation works;
- Projects work;
- Blog works;
- at least one approved article is published before Blog is presented as published editorial content;
- drafts remain excluded;
- RSS works;
- Contact works end-to-end;
- 404 works;
- critical links/CTAs work.

### 12.3 Accessibility — blocking

- no unresolved known axe `critical`/`serious` issue without approval;
- keyboard usable;
- focus visible;
- semantic headings;
- correct alt behavior;
- reduced motion;
- contrast;
- readable Blog code/tables on small screens.

### 12.4 SEO — blocking

- title/description;
- canonical;
- hreflang;
- sitemap;
- robots;
- Open Graph;
- structured data;
- Blog/BlogPosting where appropriate;
- RSS;
- 301;
- no accidental production noindex;
- no draft article indexed.

### 12.5 Security — blocking

- secrets protected;
- HTTPS;
- Turnstile server-side;
- form rate limiting;
- WAF/Cloudflare layer;
- security headers;
- CSP in agreed launch state;
- no sensitive public errors.

### 12.6 Design — blocking

- `/ui` approved;
- Signal Editorial respected;
- desktop/mobile reviewed;
- Light/Dark reviewed;
- Blog long-form reviewed;
- no clearly off-system components.

### 12.7 Quality targets — not absolute blockers

- Lighthouse Performance around 90+.
- Accessibility/SEO/Best Practices ideally 95+.
- Core Web Vitals green.
- reasonable image/JS weight.
- no meaningful visual regressions.

---

## 13. Phase Definition of Done

A phase is complete when:

1. expected repository outcome exists;
2. dependencies/boundaries are respected;
3. relevant validation passes;
4. outcome can be demonstrated;
5. no known blockers remain inside scope;
6. the next phase does not depend on hidden incomplete work.

---

## 14. Nerv usage

The plan is not a pre-materialized Work list.

Expected flow:

```text
inspect repository state
→ identify next coherent pending outcome
→ propose Work in English
→ human approval
→ materialize
→ execute Tasks
→ validate
→ Review
→ Close
→ re-evaluate plan/repository
```

Avoid mega-Works such as:

```text
Build Edhutech V1
```

Do not implement deferred capabilities merely because architecture mentions them.

---

## 15. Near-term outcomes

Without pre-assigning Work IDs:

1. Resolve/commit the pre-existing agent Skills + Astro Docs MCP baseline cleanly.
2. Update the four V1 sources of truth for English development documentation + Blog.
3. Signal Editorial foundation + `/ui`, including representative Blog long-form patterns.
4. Application shell + theme + i18n routing.
5. Spanish Home.
6. Services.
7. Project system.
8. Project content/cases.
9. Blog system.
10. First approved Blog article.
11. Trajectory.
12. Contact end-to-end.
13. English localization.
14. Integrated quality.
15. Staging infrastructure.
16. Migration/launch.

The agent may propose different Work boundaries when the real repository state supports a more coherent unit.

---

## 16. Post-launch

Review:

- contact submissions;
- Worker errors;
- broken links;
- Search Console;
- Blog crawl/indexation;
- RSS;
- Core Web Vitals;
- Clarity;
- Cloudflare Web Analytics;
- WAF/rate-limit false positives;
- observed mobile UX.

Convert real findings into new Works.

---

## 17. Future evolution

Possible later initiatives:

- additional portfolio cases;
- more Blog formats/content series;
- public technical case study of building Edhutech;
- neutral Astro starter/template derived from architecture without Signal Editorial identity;
- quote calculator;
- SEO/commercial tools;
- PostHog;
- R2/Images;
- CRM;
- AI-enabled tools.

They require independent scope and are not V1 debt.

---

## 18. Final plan definition

Edhutech V1 progresses from a small validated technical foundation toward the complete site, stabilizing the visual system and cross-cutting capabilities first, then content journeys, Projects, Blog, conversion, English localization, production-like staging, and launch.

Nerv governs execution units. This plan governs **direction, dependencies, outcomes, and release conditions**.
