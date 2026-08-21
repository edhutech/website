<!-- Nerv managed discovery bridge -->
For Nerv-governed work, read `.agents/skills/nerv/SKILL.md` and follow it.
<!-- End Nerv managed discovery bridge -->

# Edhutech V1 Development Guardrails

## Authority and scope

The four documents in `docs/website-v1/` are the project sources of truth, in this order:

1. `01-copy-master.md` for approved content, positioning, editorial architecture, and SEO copy.
2. `02-design-system-signal-editorial.md` for visual identity, tokens, behavior, and visual accessibility.
3. `03-technical-architecture.md` for software architecture, infrastructure, security, content, and testing.
4. `04-implementation-plan.md` for sequence, dependencies, gates, and release conditions.

External Skills, examples, and generic recommendations are subordinate to these documents. Do not apply contradictory generic conventions, including Tailwind 3 configuration patterns, generic `darkMode` setup, `/es/` URL prefixes, `x-default`, or `Organization` structured data, unless the project sources explicitly authorize them.

Do not rewrite approved Spanish copy during implementation unless the active Work explicitly authorizes it. Do not change the Signal Editorial direction or the approved architecture for local convenience.

Do not implement React, a CMS, a database, general SSR, authentication, R2, Cloudflare Images, PostHog, or other future capabilities unless the active Work explicitly authorizes them. Keep Resend, Turnstile, Worker runtime, secrets, and all other server-side infrastructure outside frontend code.

## Repository language policy

English is the default language for all development work and agent interaction in this repository.

Use English for:

- prompts sent to OpenCode, Nerv, or other coding agents;
- Work proposals, Tasks, Reviews, implementation notes, and technical decisions;
- technical documentation and repository instructions;
- code, identifiers, types, interfaces, comments, tests, configuration, and scripts;
- commit messages;
- architecture, infrastructure, security, and validation artifacts.

Localized user-facing content is the exception. Approved Spanish website copy remains in Spanish and must not be translated, rewritten, summarized, or stylistically adjusted unless the active Work explicitly authorizes localization or copy changes. When English website content is implemented, treat it as a separate localized content variant rather than replacing the approved Spanish source.

## Architecture

Use Astro as the first choice. Prefer static HTML, CSS, and native browser APIs; keep client JavaScript to the minimum required by a real interaction. TypeScript uses `strict`; avoid `any` and require explicit justification when it is unavoidable.

Keep the dependency direction:

```text
pages -> modules -> entities -> shared
```

- `pages` are route entry points and composition. Keep them light and free of unnecessary business logic.
- `modules` contain area-specific composition and logic. Modules must not import sibling modules directly.
- `entities` represent real, reusable domain concepts and must not depend on modules or pages.
- `shared` contains generic cross-cutting UI, i18n, SEO, theme, configuration, and focused helpers. It must not depend on entities, modules, or pages.

Apply `local-first, shared when proven reusable`. Keep specific components and helpers in their module until repetition, behavior, stable design-system rules, or a meaningful maintenance benefit demonstrates reuse.

Use aliases when crossing approved architectural boundaries. Avoid deep imports that cross boundaries. Do not create `index.ts`, barrel files, or public APIs preventively in every folder. Add a public API only when a real boundary is consumed from outside its module. Avoid indiscriminate `export *`; expose deliberate, narrow exports.

Use the simplest solution that satisfies the requirement. Do not add dependencies when Astro, TypeScript, CSS, or browser APIs solve the problem reasonably.

## Astro and styling

- Astro components use `PascalCase.astro`.
- Functions and variables use `camelCase`.
- Types and interfaces use `PascalCase`.
- Routes and slugs use lowercase `kebab-case`.
- Pages compose components; they do not recreate the design system locally.
- Tailwind CSS 4 remains CSS-first, using `@import` and `@theme`; do not introduce obsolete Tailwind 3 configuration patterns.
- Use Signal Editorial semantic tokens for colors, typography, spacing, radii, borders, motion, and tones. Do not add arbitrary HEX colors, fonts, radii, spacing, or curves when an equivalent token exists.
- Treat `light | dark` theme and `default | inverse` tone as separate concepts. Do not create duplicate Light/Dark component implementations.
- Comments must explain non-obvious decisions or constraints. Do not comment trivial code.
- Abstractions must reduce real duplication or clarify a stable boundary; do not create speculative layers, entities, adapters, or empty APIs.

## Accessibility

Accessibility is part of implementing every component, not a later cleanup task. Target WCAG 2.2 AA and verify semantic HTML, heading hierarchy, labels, names, alt text, keyboard operation, visible focus, focus order, contrast, touch targets, reduced motion, and non-color-only states. Prefer native HTML before ARIA. Decorative graphics must not add noise to the accessibility tree.

## Content and i18n

- Approved content remains outside visual components when separation improves maintenance or localization.
- Spanish is the default locale and does not use a URL prefix.
- English uses `/en/` and translated slugs.
- Do not detect the initial locale automatically or create English routes by fragile string replacement.
- Route equivalences use a typed semantic route registry that feeds navigation, language switching, canonical URLs, `hreflang`, breadcrumbs, and internal links.
- Do not invent metrics, testimonials, clients, outcomes, or other factual claims. Use only verifiable project evidence.
- Projects and Blog Articles use their own content models and Content Collections when their approved phases are implemented; do not create complete collections for either content type in unrelated Works.
- Localized Project and Blog Article entries may use translated slugs. Stable IDs should relate equivalent ES/EN content when required by the technical architecture.
- Blog Article body content and metadata are editorial content and must remain outside visual components.

## Security

Never commit or expose secrets in frontend code. Frontend code must not import Resend or provider SDKs intended for server-side use. Keep Worker routes and provider adapters behind small server-side boundaries. Validate untrusted input server-side, use allowlists for finite values, avoid leaking provider responses or internal details, and do not log unnecessary PII.

## Testing and validation

Tests should cover meaningful logic and behavior, not pursue artificial markup coverage. Use Vitest selectively for deterministic logic such as route registries, locale mapping, content helpers, and validation. Add focused browser or accessibility checks when the changed behavior requires them.

Before closing future Works, keep these commands operational and run the relevant full set:

```text
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

## Commits

Commits use Conventional Commits with this format:

```text
type: short description
```

Allowed types initially are `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `build`, and `ci`.

- Keep the description brief, specific, and in English.
- Use imperative wording and an initial lowercase letter, except for proper names.
- Do not require scopes yet.
- Each commit must represent one coherent unit of change.
- Do not mix unrelated changes.
- Do not use `feat` for documentation, tooling, or maintenance.
- Do not use Work IDs or generic messages such as `changes`, `updates`, or `work completed`.
- Describe the actual change produced.
- Do not create manual commits that contradict Nerv's governed lifecycle; Nerv owns Work closure and attribution.

Valid examples:

```text
feat: add Signal Editorial button primitives
fix: preserve dark theme across navigation
docs: define repository development conventions
chore: initialize Edhutech website foundation
test: add contact validation coverage
refactor: extract shared project metadata
```
