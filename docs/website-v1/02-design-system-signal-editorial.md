# Edhutech — Signal Editorial Design System

> Version 1.7 · September 9, 2026
> Status: approved visual system for Edhutech Website V1 and inheritance reference for Edhutech open-source products.  
> Documentation language: English. Localized user-facing copy keeps its target language.

---

## 1. Purpose

Signal Editorial is the root visual system for **Edhutech**.

It combines a clear editorial composition with technical visual signals to communicate:

> **product, technology, and business**, in that order.

The system should feel:

- editorial, not generically corporate;
- technological without relying on AI/programming clichés;
- structured but not rigid;
- professional, energetic, and recognizable;
- modular enough for selected open-source products to inherit a related family.

Technology is communicated through structure, grid, geometry, and behavior — not through fake terminals, chips, brains, decorative code, neon cyberpunk motifs, or generic "AI" imagery.

---

## 2. Principles

### 2.1 Signal before decoration

Coral, nodes, lines, cuts, and geometry must indicate hierarchy, relation, direction, or action. They are not filler.

### 2.2 Global themes and intentional contrast are different concepts

Edhutech has a selectable global theme and independent section-level editorial contrast.

- Default theme: `light`.
- Alternate theme: `dark`.
- First visit is Light even when the operating system prefers Dark.
- The selected theme persists across navigation and future visits.
- Light remains predominantly light throughout the experience.
- Dark remains predominantly dark throughout the experience.
- `tone="inverse"` remains available as an intentional exception for a specific component or section, not as the default section rhythm.

```text
theme = light | dark
tone  = default | inverse
```

| Theme | default tone              | inverse tone              |
| ----- | ------------------------- | ------------------------- |
| Light | light surface / dark text | dark surface / light text |
| Dark  | dark surface / light text | light surface / dark text |

Do not create separate Light/Dark copies of the same component.

### 2.3 Editorial modularity

Information is organized into clear blocks with strong typography, generous space, and a subtly legible grid.

### 2.4 One system, different intensities

Edhutech uses the most editorial expression. Open-source products may increase technical density while preserving typography, geometry, spacing, and shared behavior.

---

## 3. Brand identity

### 3.1 Name

Official spelling:

**Edhutech**

Use a capital `E` only. Do not use `EdhuTech` or visually separate `Edhu` from `tech`.

Verbal signature:

**Producto, tecnología y negocio**

The signature remains Spanish brand language unless a separate brand-language decision changes it.

### 3.2 Logo

Approved logo:

- isotipo built from two opposite open corners;
- top-right corner in coral `#F04F3D`;
- bottom-left corner in `#0D1020` on light backgrounds and `#F6F4FA` on dark backgrounds;
- `Edhutech` wordmark in Oxanium SemiBold 600.

Approved compositions:

1. horizontal lockup;
2. isotipo only;
3. monochrome;
4. inverted.

Do not:

- distort, rotate, stretch, or enclose the mark;
- change color placement;
- replace the wordmark typeface;
- emphasize `tech` separately;
- add gradients, glow, drop shadows, or 3D effects;

---

## 4. Color

### 4.1 Core palette

| Token          |       Hex | Role                                                |
| -------------- | --------: | --------------------------------------------------- |
| `signal-coral` | `#F04F3D` | brand signal, action, selection                     |
| `ink-950`      | `#0D1020` | dark background, primary text, structure            |
| `lavender-400` | `#B7B3C7` | borders, lines, secondary details                   |
| `lavender-100` | `#E7E8EC` | cool Silver Lavender secondary surface and dividers |
| `paper-50`     | `#F6F4FA` | light background and light-on-dark text             |

### 4.2 Semantic roles

| Role              | Light                     | Dark                   |
| ----------------- | ------------------------- | ---------------------- |
| Main background   | `#F6F4FA`                 | `#0D1020`              |
| Primary text      | `#0D1020`                 | `#F6F4FA`              |
| Secondary text    | primary at ~72%           | primary at ~72%        |
| Border            | lavender-400 ~65%         | lavender-400 ~42%      |
| Secondary surface | `#E7E8EC` Silver Lavender | paper at ~6%           |
| Primary action    | `#F04F3D`                 | `#F04F3D`              |
| Focus             | coral + 2px separation    | coral + 2px separation |

### 4.3 Coral usage

Coral is a signal, not a dominant surface.

Typical uses:

- primary CTA;
- active links and selected states;
- line nodes/endpoints;
- small restrained line segments;
- one focal part of selected 3D/illustrative compositions;
- logo accent.

Guideline: coral should generally remain around **10–15% or less** of a complete composition.

### 4.4 Contrast

Known reference combinations:

- `#0D1020` on `#F04F3D`: suitable for normal button text.
- `#F6F4FA` on `#F04F3D`: not suitable for normal-size text without additional validation.

Do not rely on coral alone for state meaning.

---

## 5. Typography

| Role                 | Family        | Weights       |
| -------------------- | ------------- | ------------- |
| Wordmark             | Oxanium       | 600           |
| Headings             | Chakra Petch  | 600           |
| Body/UI              | Inter         | 400, 500, 600 |
| Metadata/code labels | IBM Plex Mono | 500, 600      |

Rules:

- Oxanium is reserved for the wordmark.
- Chakra Petch carries the editorial headline voice.
- Inter supports extended reading and UI.
- IBM Plex Mono is for concise metadata, dates, labels, and code; not long prose.
- Avoid long uppercase text.

### 5.1 Web type scale

| Token        | Typeface/weight   |                           Size | Line height |
| ------------ | ----------------- | -----------------------------: | ----------: |
| `display-xl` | Chakra Petch 600  |     `clamp(3rem, 7vw, 6.5rem)` |         .94 |
| `display-lg` | Chakra Petch 600  |  `clamp(2.5rem, 5vw, 4.75rem)` |         .98 |
| `heading-1`  | Chakra Petch 600  | `clamp(2.25rem, 4vw, 3.75rem)` |        1.02 |
| `heading-2`  | Chakra Petch 600  | `clamp(1.75rem, 3vw, 2.75rem)` |        1.08 |
| `heading-3`  | Chakra Petch 600  |                       `1.5rem` |        1.16 |
| `body-lg`    | Inter 400         |                     `1.125rem` |        1.65 |
| `body-md`    | Inter 400         |                         `1rem` |         1.6 |
| `body-sm`    | Inter 400         |                      `.875rem` |        1.55 |
| `label`      | IBM Plex Mono 600 |                       `.75rem` |         1.3 |

Default long-form measure: **55–72 characters per line**.

---

## 6. Grid and spacing

- Base unit: `4px`.
- Primary rhythm: multiples of `8px`.
- Scale: `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128`.

| Viewport          | Side margin | Columns | Gutter |
| ----------------- | ----------: | ------: | -----: |
| Mobile `<640`     |        20px |       4 |   16px |
| Tablet `640–1023` |        32px |       8 |   20px |
| Desktop `≥1024`   |     48–64px |      12 |   24px |

Recommended max content width: `1280px`.

Major sections:

- desktop vertical padding: `80–128px`;
- mobile vertical padding: `56–80px`.

Asymmetry is allowed when alignment remains clear.

---

## 7. Geometry

Signal Editorial uses editorial rectangles with partially open/cut corners.

- Controls: square or max `2px` radius.
- Editorial containers: `0–4px`.
- Hero/focal modules may use one angular cut.
- Pills are not a dominant pattern.
- Standard border: `1px`.
- Emphasis border: `2px` only for focus/selection/active signals.
- Avoid diffuse heavy shadows.

---

## 8. Imagery and 3D direction

Preferred image direction:

- modular/architectural;
- matte or lightly translucent;
- geometric;
- restrained isometric/front perspective;
- one coral module or signal;
- editorial whitespace.

Avoid:

- AI brains;
- glowing circuitry;
- humanoid robots;
- fake terminals as hero decoration;
- cyberpunk neon;
- generic stock "innovation" imagery.

Project evidence may use real screenshots, interfaces, diagrams, prototypes, or product imagery when available.

---

## 10. Core component behavior

Signal Editorial must support, at minimum:

- Button.
- TextLink.
- Tag/metadata label.
- Logo.
- IconLink.
- Container.
- Section.
- Header.
- Footer.
- CTASection.
- ProjectCard.
- ArticleCard.
- ThemeToggle.
- LocaleIndicator (display-only locale context).

Interactive components must define:

- default;
- hover;
- focus-visible;
- active when relevant;
- disabled when relevant.

Focus visibility is mandatory.

---

## 11. Header

The Header contains:

- Edhutech identity;
- primary navigation;
- Theme Toggle;
- ES/EN Language Switcher;
- primary CTA.

Spanish primary navigation:

```text
Servicios · Proyectos · Productos · Sobre mí · Conversemos
```

ES/EN remains a utility language control rather than a primary content destination. Blog routes and content remain active, but Blog is excluded from primary navigation.

Theme and language controls are utility controls and must not visually compete with the primary CTA.

The desktop navigation exposes accessible dropdown/disclosure menus:

```text
Servicios
├── Producto → /servicios/construccion-productos
├── Acompañamiento → /servicios/acompanamiento-producto
├── Soluciones → /servicios/soluciones-web
└── Formación → /servicios/formacion

Proyectos
├── AI Product Builder → /proyectos/ai-product-builder
└── Soluciones web → /proyectos/soluciones-web
```

Mobile navigation must provide the equivalent accessible disclosure/accordion interaction and preserve the same destinations.

### 11.1 ThemeToggle

ThemeToggle is a compact icon-based utility control, not a prominent labeled button. It must preserve:

- an accessible name that communicates the next theme action;
- visible state communication for the current theme;
- keyboard operation and visible focus;
- persistence across navigation and visits;
- synchronization when more than one toggle is rendered.

The label may be available to assistive technology while the visual control remains icon-based. The broader visual refinement of the icon and surrounding header is deferred to a later integrated audit.

---

## 12. Cards

Cards are not generic rounded containers.

### 12.1 Project cards

Should prioritize:

- project name;
- concise category/role metadata;
- meaningful image/evidence when available;
- short descriptive copy;
- clear `Ver proyecto` action.

### 12.2 Article cards

Should prioritize:

- title;
- description/deck;
- publication date;
- optional tag(s);
- optional cover;
- accessible link area.

Do not visually overload article cards with multiple category chips.

---

# 13. Blog and long-form editorial patterns

Blog is now a first-class V1 surface.

## 13.1 Article header

An article header may contain:

- short metadata/eyebrow;
- H1;
- description/deck;
- publication date;
- update date when meaningful;
- reading metadata if implemented and accurate;
- optional cover image.

The title remains the dominant element. Supporting layout must not compete with the title.

## 13.2 Article body

Long-form prose uses a narrower reading column than general page layouts.

Recommended reading measure:

```text
60–72ch
```

Article body supports:

- H2–H4;
- paragraphs;
- ordered/unordered lists;
- inline links;
- blockquotes;
- figures and captions;
- tables when readable/responsive;
- inline code;
- code blocks;
- horizontal rules;
- callout patterns only when semantically useful.

### Headings

- H1 exists in the article header.
- Article body starts from H2.
- Do not skip hierarchy for visual size.

### Links

Inline links must remain identifiable without relying only on coral. Use underline or another persistent affordance suitable to the context.

### Code

- Use IBM Plex Mono or the approved code face.
- Code blocks require strong contrast.
- Long lines must scroll rather than break the layout.
- Do not use terminal styling as decoration around code.

### Blockquotes

Blockquotes use typography, border/line signal, and spacing — not oversized quote marks or decorative cards.

### Images and figures

- Provide meaningful alt text or empty alt for purely decorative content.
- Captions are visually subordinate.
- Do not force all images to full viewport width.
- Avoid unnecessary rounded corners.

### Tables

- Preserve semantic table markup.
- Provide horizontal overflow where needed.
- Do not compress text until it becomes unreadable on mobile.

## 13.3 Article footer

May contain:

- sources/references;
- related articles;
- related project/service;
- restrained CTA.

Do not turn every article into a sales landing.

## 13.4 Reading experience

- Typography and whitespace are more important than decorative geometry inside long-form content.
- Decorative density decreases inside article bodies.
- Light/Dark must both maintain comfortable long-form contrast.
- Reduced motion applies to article UI as elsewhere.

---

## 14. Theme implementation contract

The design system distinguishes:

```text
data-theme="light|dark"
```

from section tone.

First visit:

```text
light
```

Stored user choice may be applied early on later visits to avoid a visible Light→Dark flash.

The design system does not prescribe implementation code; `03-technical-architecture.md` does.

The global theme controls the predominant site surface. Components must not systematically alternate full Light/Dark sections within one selected theme. `inverse` is an intentional local contrast exception.

### 14.1 Deferred integrated visual refinement

The current Signal Editorial execution, especially geometric compositions, requires a later integrated refinement and audit. This is intentionally deferred while structural routes, content, navigation, and application behavior are completed. The refinement should run after the main Spanish structural pages are complete and before English localization where appropriate; it must not fabricate project evidence or replace the established system direction.

---

## 15. Responsive behavior

Mobile is not a compressed desktop screenshot.

On smaller screens:

- preserve hierarchy;
- allow editorial blocks to stack;
- keep touch targets usable;
- avoid overly narrow columns;
- maintain readable code/tables through overflow;
- prioritize content over decorative geometry.

---

## 16. Accessibility

Target: **WCAG 2.2 AA**.

Design requirements include:

- sufficient contrast;
- visible focus;
- keyboard-operable controls;
- touch targets suitable for mobile;
- reduced motion;
- semantic control states;
- text alternatives for meaningful imagery;
- no state communicated by color alone;
- body copy that remains readable in both themes.

ARIA is not a visual styling mechanism and should be used only when semantic HTML is insufficient.

---

## 17. Component reuse rule

A component becomes shared when it represents a stable, reusable pattern.

Project-, Blog-, or module-specific components remain local until reuse is demonstrated.

Do not promote every local component into the global design system.

---

## 18. `/ui` visual catalog

`/ui` is the noindex living internal reference for the real production UI system. It renders real components and realistic, bounded data; it is not a second page builder, a gallery of duplicated mocks, or a place to invent variants that production does not support.

The catalog's information architecture mirrors the canonical component taxonomy:

```text
/ui
├── Overview
├── Building UI
├── Foundations
│   ├── Color
│   ├── Typography
│   ├── Spacing
│   ├── Surfaces and theme/tone relationship
│   ├── Borders
│   └── Geometry
├── UI primitives
│   ├── Button
│   ├── TextLink
│   ├── Metadata
│   ├── Icon
│   └── Card primitives (Card, CardContent, CardFooter, CardMedia)
├── Layout primitives
│   ├── Container
│   └── Section
├── Shared Compositions
│   ├── InfoCard
│   └── RouteCard
├── Shared Patterns
│   ├── Section header
│   ├── Hero
│   ├── CTA
├── Shell
│   ├── Header
│   ├── Footer
│   └── LocaleIndicator
├── Domain UI
│   ├── ServiceCard
│   ├── ProjectCard
│   └── ProductCard
├── Module UI
│   ├── ArticleCard, ArticleHeader
│   ├── OfferCard, ContactForm
│   └── HomeHeroVisual, IndexedItem
└── Verification contexts
    ├── Responsive behavior
    ├── Keyboard and focus
    ├── Reduced motion
    └── Theme and tone
```

Every documented real component shows only the information needed to understand and review its production contract:

- purpose and responsibility;
- anatomy and semantic structure;
- supported variants, states, and theme/tone behavior;
- representative usage with realistic bounded data or slots;
- accessibility and responsive constraints when the component owns them.

`/ui` may demonstrate a domain component when that component is part of the production system, but it labels the component's domain owner. It does not promote domain UI into shared UI merely by displaying it. It may show a pattern in isolation; it must not reconstruct complete production pages to do so.

Foundations demonstrate semantic tokens and their visual roles, never arbitrary token permutations. UI primitives demonstrate their native state model, including the canonical `Card` anatomy. Layout primitives demonstrate boundaries and rhythm without nesting fake page structure. Shared compositions demonstrate stable generic roles; entity and module presentations remain in their owning layers. `ContentCard` and `MediaCard` are retired. Shared patterns demonstrate larger editorial or structural arrangements while preserving consumer-controlled heading semantics. Shell, domain UI, module UI, and verification contexts remain explicit catalog views so the taxonomy matches the technical architecture.

The catalog remains able to review palette/contrast, typography, spacing, Light/Dark, default/inverse tone, interactive states, desktop/mobile behavior, keyboard focus, reduced motion, navigation shell, forms, project/article presentations, and representative long-form editorial content. It must use the actual production contract for each demonstrated surface; a component that is experimental, catalog-only, or has no approved production placement is explicitly marked as such rather than treated as canonical.

---

## 19. Review checklist

Before approving a new pattern:

- Is hierarchy recognizable without coral?
- Is coral acting as signal rather than dominant fill?
- Does technology come from structure/form rather than cliché?
- Does supporting detail guide rather than decorate?
- Is theme distinct from section tone?
- Is the logo unchanged and legible?
- Are typeface roles respected?
- Are interactive states keyboard-usable?
- Does mobile preserve intent?
- For long-form content, is reading comfort prioritized?
- Could this belong to Edhutech without generic tech/AI decoration?

---

## 20. Closed decisions

- Brand: Edhutech.
- Verbal frame: Producto, tecnología y negocio.
- Visual direction: Signal Editorial.
- Coral: `#F04F3D`.
- Dark surface: `#0D1020`.
- Wordmark: Oxanium 600.
- Headings: Chakra Petch.
- Body/UI: Inter.
- Metadata/code: IBM Plex Mono.
- Light first visit.
- User-selectable persistent Dark.
- Section tone: default/inverse.
- Restrained line accents as supporting detail.
- ES/EN language control.
- Blog routes and content active; Blog excluded from primary navigation.
- Blog long-form patterns are part of the system.
- Compact icon-based ThemeToggle with accessible state and persistence.
- Accessible desktop dropdown/disclosure navigation and equivalent mobile disclosure.
- Visual refinement audit is deferred until the main Spanish structural pages are complete and before English localization where appropriate.
- Semantic tokens are the implementation contract.
- `/ui` uses real components.
- Technical implementation belongs to `03-technical-architecture.md`.

---

## 21. Visual reference

The associated Signal Editorial master board remains the visual reference.

This document takes precedence for accessibility, behavior, responsive rules, theme/tone semantics, and Blog editorial patterns.
