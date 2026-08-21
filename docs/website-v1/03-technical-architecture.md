# Edhutech — Technical Architecture

> Versión 1.0 · 21 de agosto de 2026  
> Estado: arquitectura técnica aprobada para Edhutech Website V1.

## 1. Propósito

Este documento define **cómo se construye y opera técnicamente Edhutech V1**. Su función es evitar que la implementación tenga que reinterpretar decisiones de stack, modularidad, internacionalización, tema, infraestructura, seguridad, contenido, testing u operación.

No define el copy ni rediseña Signal Editorial.

### 1.1 Fuentes de verdad

- `01-copy-master.md`: contenido, posicionamiento, arquitectura editorial, SEO editorial y copy aprobado.
- `02-design-system-signal-editorial.md`: identidad visual, componentes, tokens, comportamiento y accesibilidad visual.
- `03-technical-architecture.md`: arquitectura del software e infraestructura.
- `04-implementation-plan.md`: secuencia de construcción, dependencias, gates y lanzamiento.

Cuando exista una contradicción técnica con una nota histórica de los documentos anteriores, **este documento prevalece únicamente para la implementación técnica**. Nunca autoriza a reescribir el copy aprobado ni a reinterpretar el sistema visual.

---

## 2. Definición arquitectónica

Edhutech se construirá como:

> **Un monolito modular web, static-first, content-driven y component-driven, construido con Astro, con capacidades dinámicas serverless/edge aisladas y Cloudflare como capa de entrega y seguridad.**

### 2.1 Principios

1. **Static-first, no static-only.** Todo lo que pueda resolverse durante build debe permanecer estático. El código dinámico se introduce solo cuando una necesidad real lo exige.
2. **Component-first.** Los patrones estables se implementan una vez y se reutilizan.
3. **Content-driven.** El contenido aprobado se mantiene separado de la composición visual cuando aporta mantenibilidad y localización.
4. **Domain-oriented.** El código específico se organiza alrededor de áreas funcionales, no en carpetas globales sin contexto.
5. **Progressive complexity.** Se usa la solución más simple capaz de resolver la necesidad.
6. **Local first, shared when proven reusable.** Un componente o helper permanece cerca de su módulo hasta demostrar reutilización real.
7. **Dependency direction.** Las dependencias se mueven hacia capas inferiores y más genéricas.
8. **Provider isolation.** Servicios externos se consumen detrás de una frontera pequeña cuando su sustitución futura es razonable.
9. **Security by default.** Las protecciones del formulario, secrets, headers y capa Cloudflare son parte de V1, no mejoras posteriores.
10. **No speculative infrastructure.** Estar preparado para R2, PostHog, base de datos o herramientas futuras no significa implementarlos ahora.

### 2.2 Escalera de complejidad

Cada nueva capacidad debe empezar en el nivel más simple posible:

```text
1. Static content
        ↓ si no alcanza
2. Client-side functionality
        ↓ si no alcanza
3. Edge function
        ↓ si no alcanza
4. External service / storage
        ↓ si no alcanza
5. Persistence / full application capability
```

---

## 3. Stack V1

### 3.1 Core

- Astro.
- TypeScript.
- Tailwind CSS 4.
- Plugin oficial `@tailwindcss/vite`.
- Generación estática para el sitio.
- Componentes `.astro` como unidad principal de UI.
- HTML semántico y CSS como base.
- JavaScript/TypeScript nativo para interacciones pequeñas.

### 3.2 React

React **no se instalará inicialmente**.

Solo podrá incorporarse cuando una interacción concreta justifique una isla de cliente cuya complejidad no pueda resolverse de forma razonable con Astro y JavaScript nativo. Añadir React no implica convertir el sitio en una SPA.

### 3.3 Dependencias deliberadamente excluidas de V1

- CMS.
- Base de datos.
- Autenticación o cuentas.
- Backend Node persistente.
- SSR general.
- Microservicios.
- Microfrontends.
- Storybook.
- Librería UI externa que imponga un lenguaje visual diferente a Signal Editorial.

---

## 4. Modelo de ejecución y despliegue

### 4.1 Sitio estático

Astro genera el sitio durante build:

```text
Astro source
    ↓
astro build
    ↓
dist/
    ↓
Cloudflare Workers Static Assets
```

Las páginas públicas, CSS, JavaScript estático, fuentes e imágenes del build se sirven como assets estáticos.

### 4.2 Capacidades dinámicas

V1 tendrá una capacidad dinámica obligatoria:

```text
POST /api/contact
```

La API se ejecutará mediante Cloudflare Worker.

La intención es que únicamente las rutas dinámicas necesarias ejecuten Worker code; el tráfico normal del sitio debe seguir sirviéndose directamente como Static Assets.

### 4.3 Configuración conceptual de routing

```text
/static page or asset
        ↓
Workers Static Assets

/api/*
        ↓
Cloudflare Worker
```

La configuración final de Wrangler debe mantener esta separación, utilizando routing selectivo para `/api/*` en lugar de ejecutar el Worker para todas las solicitudes.

### 4.4 Astro Cloudflare adapter

No se instalará un adapter de renderizado Cloudflare mientras Astro permanezca completamente prerenderizado. Si en el futuro se incorpora on-demand rendering, server islands u otra capacidad server-rendered, esa decisión requerirá una revisión arquitectónica explícita.

---

## 5. Cloudflare como Edge & Security

Cloudflare será la capa pública de entrada de Edhutech.

### 5.1 V1

- DNS proxied.
- CDN / Static Assets.
- TLS / HTTPS.
- Redirección HTTP → HTTPS.
- Protección DDoS.
- WAF administrado disponible para el plan elegido.
- Rate limiting del endpoint sensible.
- Turnstile para el formulario de contacto.
- Cache para contenido estático cuando corresponda.
- Workers Logs para la operación dinámica.

### 5.2 HSTS

HSTS no se activará antes de verificar producción sobre HTTPS de forma estable.

Secuencia:

```text
HTTPS estable
→ validación en producción
→ HSTS conservador
→ ampliar únicamente si existe motivo
```

No se utilizará preload inicialmente.

### 5.3 Evolución prevista

Cloudflare podrá incorporar posteriormente, sin ser parte obligatoria de V1:

- R2 para object storage.
- Cloudflare Images para transformaciones dinámicas.
- Workers adicionales para Tools.
- Persistencia compatible con las necesidades de futuras herramientas.

---

## 6. Arquitectura lógica interna

La aplicación se divide en cuatro niveles principales:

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

Responsabilidad:

- Routing Astro.
- Selección de locale.
- Composición de módulos de alto nivel.
- Paso de metadata específica de la ruta.

Las páginas deben permanecer ligeras. No deben convertirse en archivos donde se reimplemente el design system ni se concentre lógica de negocio.

### 6.2 `modules`

Áreas funcionales iniciales:

- `home`
- `services`
- `projects`
- `trajectory`
- `contact`

Un módulo contiene componentes y lógica específica de su área.

**Regla:** un módulo no debe importar directamente otro módulo hermano. Cuando ambos necesitan un concepto común, este debe extraerse a una capa inferior apropiada.

### 6.3 `entities`

Solo se crea una entidad cuando existe un concepto de dominio reutilizable real.

Entidad inicial prevista:

- `project`

No se crearán entidades artificiales para cada sustantivo del sitio.

### 6.4 `shared`

Contiene infraestructura realmente transversal y libre de conocimiento específico de negocio:

- UI de Signal Editorial.
- i18n compartido.
- SEO.
- Theme.
- Configuración.
- Helpers pequeños y focalizados.

`shared` no puede importar `entities`, `modules` ni `pages`.

---

## 7. Reglas de dependencia

### 7.1 Permitido

```text
pages    → modules, entities, shared
modules  → entities, shared
entities → shared
shared   → dependencias externas genéricas
```

### 7.2 No permitido

```text
shared   → entities/modules/pages
entities → modules/pages
modules  → sibling modules
frontend → worker secrets/provider SDKs
```

### 7.3 Public APIs

Los límites importantes pueden exponer una superficie pública mediante `index.ts` cuando aporte claridad.

No se usarán barrel files gigantes ni `export *` indiscriminados.

Dentro del mismo módulo se permiten imports relativos. Entre fronteras se prefieren aliases y APIs públicas estables.

### 7.4 Enforcement

ESLint deberá impedir patrones de imports que rompan las fronteras acordadas cuando sea razonable hacerlo automáticamente.

---

## 8. Estructura de carpetas propuesta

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
│   │   ├── trayectoria.astro
│   │   ├── contacto.astro
│   │   ├── en/
│   │   ├── ui.astro
│   │   └── 404.astro
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ProjectLayout.astro
│   │
│   ├── modules/
│   │   ├── home/
│   │   ├── services/
│   │   ├── projects/
│   │   ├── trajectory/
│   │   └── contact/
│   │
│   ├── entities/
│   │   └── project/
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
│   │   └── projects/
│   │       ├── es/
│   │       └── en/
│   │
│   ├── content.config.ts
│   ├── assets/
│   │   ├── brand/
│   │   ├── organizations/
│   │   ├── projects/
│   │   └── editorial/
│   │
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
│
├── astro.config.mjs
├── wrangler.jsonc
├── tsconfig.json
└── package.json
```

Esta estructura es una guía de V1. Ajustes menores de naming están permitidos durante la implementación si preservan las fronteras y simplifican el sistema.

---

## 9. Arquitectura de componentes

### 9.1 Shared UI

Signal Editorial vive principalmente en `src/shared/ui/`.

Organización recomendada:

```text
shared/ui/
├── primitives/
├── patterns/
└── layout/
```

Ejemplos de primitives:

- Button.
- Tag.
- Logo.
- IconLink.
- ThemeToggle.
- LanguageSwitcher.

Ejemplos de patterns:

- Header.
- Footer.
- CTASection.
- LogoStrip.
- CornerLine.

Ejemplos de layout:

- Container.
- Section.

### 9.2 Componentes de dominio

Un componente específico de Projects, Contact o cualquier otro módulo permanece dentro de ese módulo o entidad.

Ejemplo:

```text
entities/project/ui/ProjectCard.astro
modules/contact/ui/ContactForm.astro
```

### 9.3 Regla de extracción

Se crea o promueve un componente cuando:

- se repite;
- tiene comportamiento;
- tiene reglas propias de accesibilidad;
- representa un patrón estable del design system;
- o simplifica significativamente el mantenimiento.

No se componentiza cada fragmento de HTML por defecto.

### 9.4 Catálogo `/ui`

`/ui` debe renderizar los componentes reales de producción. No tendrá copias de HTML o CSS exclusivas para documentación.

Puede permanecer excluido de indexación y, si se decide, de producción pública.

---

## 10. Design tokens y estilos

La fuente técnica de tokens será:

```text
src/styles/global.css
```

utilizando Tailwind CSS 4 y `@theme`.

Reglas:

- No repetir HEX arbitrarios en componentes cuando exista token.
- No introducir spacing, radios o curvas nuevas sin necesidad.
- Los componentes usan nombres semánticos cuando el valor dependa del Theme o Tone.
- Las páginas ensamblan componentes; no reconstruyen Signal Editorial localmente.

`02-design-system-signal-editorial.md` es la fuente de verdad de los valores visuales.

---

## 11. Theme system

### 11.1 Default

La primera visita utiliza:

```text
Light Theme
```

No se cambia automáticamente a Dark según el sistema operativo.

### 11.2 Selección y persistencia

El usuario puede elegir Light o Dark. La preferencia se persiste localmente y debe conservarse durante la navegación y futuras visitas.

### 11.3 Evitar flash incorrecto

La preferencia almacenada debe aplicarse lo suficientemente temprano como para evitar un cambio visible Light → Dark durante carga.

### 11.4 Theme vs Tone

Son conceptos independientes:

```text
theme = light | dark
tone  = default | inverse
```

No existen componentes `LightButton` / `DarkButton`. Un único componente responde a tokens semánticos.

---

## 12. Internacionalización

### 12.1 Locales

- `es`: predeterminado.
- `en`: secundario.

### 12.2 Rutas

Español no utiliza prefijo:

```text
/
/servicios
/proyectos
/trayectoria
/contacto
```

Inglés utiliza `/en/` y slugs traducidos:

```text
/en/
/en/services
/en/projects
/en/trajectory
/en/contact
```

### 12.3 No detección automática inicial

La URL principal sirve español. No se redirige automáticamente por idioma del navegador.

### 12.4 Route registry

Las equivalencias entre idiomas deben vivir en una fuente central tipada basada en IDs semánticos de ruta.

El registro alimenta:

- navegación;
- Language Switcher;
- canonical;
- `hreflang`;
- breadcrumbs;
- links internos cuando corresponda.

No se generan rutas inglesas mediante reemplazos frágiles de strings.

### 12.5 SEO internacional

- `hreflang="es"` y `hreflang="en"`.
- Canonical autorreferencial en cada locale.
- No usar `es-419` como `hreflang`.
- No se requiere `x-default` en V1 porque español es la experiencia principal, no una página selectora neutral.

---

## 13. Arquitectura de contenido

### 13.1 Copy aprobado

El español definido en `01-copy-master.md` se considera aprobado para V1 y no debe ser reescrito por el agente salvo instrucción explícita posterior.

### 13.2 Copy editorial por páginas

El copy largo de Home, Servicios, Trayectoria, Contacto y páginas relacionadas debe mantenerse fuera de componentes visuales cuando eso evite duplicación y facilite ES/EN.

Propuesta:

```text
src/content/pages/es/
src/content/pages/en/
```

Los objetos de ambos idiomas deben satisfacer contratos TypeScript equivalentes para detectar secciones incompletas durante build.

### 13.3 Strings globales de interfaz

Navegación, estados, labels comunes, mensajes de sistema y nombres accesibles reutilizados viven en:

```text
src/shared/i18n/
```

### 13.4 Projects

Los proyectos se implementarán con Astro Content Collections.

Modelo orientativo:

```text
Project
├── projectId
├── locale
├── slug
├── title
├── category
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

`projectId` relaciona las versiones ES y EN aunque sus slugs sean diferentes.

El mismo proyecto puede alimentar Home, portafolios, relacionados y página individual sin duplicar datos estructurados.

---

## 14. SEO técnico

La infraestructura SEO debe centralizarse en layouts/helpers, no copiarse manualmente en cada página.

V1 incluirá:

- Titles y descriptions según Copy Master.
- Canonical.
- `hreflang` ES/EN.
- Open Graph.
- Social metadata necesaria.
- Sitemap.
- `robots.txt`.
- Breadcrumbs cuando corresponda.
- Structured data definido editorialmente:
  - `WebSite`.
  - `Person`.
  - `ProfilePage`.
  - `BreadcrumbList`.
  - `Service` cuando represente contenido visible y útil.
- 301 desde URLs antiguas con equivalente nuevo.

El route registry será fuente única para URLs canónicas y equivalencias de idioma.

---

## 15. Assets

### 15.1 En el repositorio / build

Inicialmente permanecen con Astro:

- logo e isotipo;
- favicon;
- iconos;
- elementos de Signal Editorial;
- assets pequeños y estables;
- imágenes de proyecto que no generen un coste de repositorio o build relevante.

### 15.2 Cloudflare R2 — evolución prevista

R2 será el almacenamiento preferido cuando exista una necesidad real de:

- capturas o renders pesados;
- PDFs y descargas;
- gran volumen de media;
- archivos generados;
- uploads futuros.

R2 **no es requisito de V1**.

### 15.3 Cloudflare Images — evolución prevista

Se evaluará cuando el volumen o variedad de imágenes justifique resize/optimización dinámica. No se activará solo por disponibilidad del servicio.

---

## 16. Contacto — primera capacidad dinámica

### 16.1 Flujo

```text
ContactForm.astro
    ↓
client-side UX validation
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

### 16.2 Contrato orientativo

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
  website?: string; // honeypot opcional
}
```

### 16.3 Límites iniciales

Como referencia inicial, sin impedir ajustes operativos durante implementación:

- Nombre: máximo 100 caracteres.
- Email: máximo 254 caracteres.
- Mensaje: máximo 3000 caracteres.
- Request body: límite pequeño y explícito.

### 16.4 Validación

- Client-side para UX.
- Server-side obligatoria para seguridad.
- `need` y `locale` mediante allowlist.
- Turnstile validado server-side.
- Verificación de hostname/action cuando aplique.
- Tokens de Turnstile no se consideran válidos por el simple hecho de llegar desde el cliente.

### 16.5 Resend

Resend será el proveedor inicial de email transaccional.

Debe consumirse detrás de una frontera pequeña:

```text
ContactService
→ MailProvider
→ ResendAdapter
```

La UI nunca importa Resend ni conoce la API key.

Reglas:

- `From` pertenece a un dominio/subdominio verificado de Edhutech.
- El email del visitante se utiliza como `Reply-To`, no como `From`.
- La API key se restringe todo lo posible.
- Se utiliza idempotencia con `submissionId` para evitar emails duplicados ante retries.

El naming exacto del subdominio de envío se puede definir durante configuración; `mail.edhutech.com` es la opción inicial recomendada.

### 16.6 Persistencia

No existe base de datos de contactos en V1.

```text
Form → Worker → Resend
```

Una integración futura de CRM se añadiría detrás del servicio sin modificar el formulario.

---

## 17. Seguridad de aplicación

### 17.1 Secrets

Como mínimo:

```text
RESEND_API_KEY
TURNSTILE_SECRET_KEY
```

- Nunca se exponen al frontend.
- Nunca se commitean.
- En Cloudflare se gestionan como Secrets, no variables públicas.
- Localmente se utiliza un único mecanismo ignorado por Git (`.dev.vars` o equivalente elegido por el runtime actual).

### 17.2 Rate limiting

`/api/contact` tendrá rate limiting desde V1.

La cifra exacta se calibrará durante implementación y staging. La arquitectura exige la protección, no un número arbitrario congelado antes de observar el flujo real.

### 17.3 Security headers

Como mínimo se definirá una política para:

- `X-Content-Type-Options`.
- `Referrer-Policy`.
- `Permissions-Policy`.
- `Content-Security-Policy`.

Los assets estáticos y las respuestas Worker deben recibir headers apropiados según su mecanismo de respuesta.

### 17.4 CSP

CSP se introduce progresivamente:

```text
Report-Only
→ validar Theme, Turnstile, analytics, fuentes e imágenes
→ enforcement
```

La policy final debe contemplar las dependencias reales de Turnstile, Cloudflare Web Analytics y Clarity sin abrir orígenes innecesarios.

### 17.5 Errores

Los mensajes públicos no deben revelar stack, secrets, provider responses internas ni información operativa sensible.

---

## 18. Analytics y observabilidad

### 18.1 V1

- **Cloudflare Web Analytics:** tráfico, performance y Core Web Vitals.
- **Microsoft Clarity:** heatmaps y session recordings/comportamiento.
- **Google Search Console:** indexación, consultas y salud SEO.

### 18.2 Consentimiento

La carga y configuración de Clarity debe respetar los requisitos de consentimiento aplicables a las regiones donde sea necesario. La solución final se definirá durante implementación sin convertir V1 en una plataforma de consent management innecesariamente compleja.

### 18.3 PostHog

PostHog queda **previsto pero no instalado en V1**.

Se evaluará cuando existan Tools, cotizadores, funnels comerciales, experimentación o product analytics que requieran eventos y funnels más ricos. Si se adopta, se reevaluará si Clarity sigue aportando suficiente valor para mantener ambas herramientas.

### 18.4 Logs

Workers Logs se usarán para operaciones dinámicas.

Preferencia:

- logs estructurados;
- IDs de submission;
- estado y duración;
- sin registrar nombre, email, mensaje u otra PII salvo necesidad explícita y justificada.

---

## 19. Testing y calidad técnica

### 19.1 TypeScript

Usar configuración `strict`.

### 19.2 Formatting y lint

- Prettier.
- Plugin Astro.
- Plugin Tailwind cuando corresponda.
- ESLint para TS/JS/Astro y reglas de fronteras.

### 19.3 Unit tests

Vitest se utilizará selectivamente para lógica real:

- route registry;
- locale mapping;
- helpers de contenido;
- validación del formulario;
- futuras calculadoras o lógica determinística.

No se persigue coverage artificial de markup estático.

### 19.4 E2E

Playwright cubrirá recorridos críticos:

- navegación ES;
- navegación EN;
- Language Switcher;
- Light default;
- Dark persistence;
- mobile navigation;
- Project routes;
- 404;
- contact submission;
- canonical/hreflang en páginas representativas.

Los E2E que validen `/api/*` deben ejecutarse contra una build servida mediante el runtime local de Cloudflare cuando sea posible, no únicamente contra un preview estático.

### 19.5 Accesibilidad automática

`axe` se integra con Playwright para detectar problemas automatizables.

No reemplaza la revisión manual de:

- keyboard;
- focus;
- headings;
- alt;
- reduced motion;
- contraste;
- orden de lectura.

### 19.6 Visual regression

Se utilizará de manera focalizada una vez aprobada la implementación visual, comenzando por:

- `/ui`;
- Home;
- vistas representativas desktop/mobile.

No se crearán snapshots masivos sin valor.

---

## 20. Quality tooling y CI

Gate técnico recomendado en CI:

```text
format check
→ lint
→ astro check
→ unit tests relevantes
→ build
→ Playwright critical suite
```

En PRs:

- Chromium: suite crítica completa.
- Firefox/WebKit: smoke tests cuando aporten cobertura útil.

Antes de release:

- Chromium.
- Firefox.
- WebKit.
- perfiles móviles representativos.

Lighthouse y Core Web Vitals son objetivos de calidad, no gates absolutos basados en una puntuación perfecta.

---

## 21. Performance

Principios:

- JavaScript mínimo.
- Cero hydration donde no sea necesaria.
- Assets responsive.
- Carga de fuentes limitada a familias/pesos utilizados.
- Evitar dependencias pesadas para interacciones triviales.
- Priorizar HTML estático y CSS.
- Lazy loading solo donde corresponda.
- Medir antes de optimizar de forma compleja.

Objetivos de lanzamiento:

- Lighthouse Performance alrededor de 90 o superior en condiciones razonables.
- Accessibility / SEO / Best Practices idealmente 95 o superior.
- Core Web Vitals en verde como objetivo operativo.

Estas métricas son señales de calidad; un punto aislado de score no reemplaza la revisión de problemas reales.

---

## 22. Redirecciones y migración

Las URLs actuales de WordPress con equivalente nuevo deben mapearse a 301.

El mapa se implementará mediante el mecanismo de redirects compatible con Workers Static Assets mientras el volumen permanezca simple.

No se crean redirects sin inventario previo de URLs actuales.

---

## 23. Evolución hacia Tools

Edhutech debe poder incorporar en el futuro herramientas pequeñas orientadas a SEO, utilidad o conversión comercial.

`Tools` es una **capacidad prevista**, no un módulo vacío de V1.

### 23.1 Tool client-only

```text
Browser → calculation → result
```

### 23.2 Cotizador + lead

```text
Browser calculation
→ result
→ lead submission
→ Worker
→ Resend / future CRM
```

### 23.3 Tool con API o IA

```text
Browser
→ Worker
→ external provider
```

### 23.4 Tool con persistencia

```text
Browser
→ Worker
→ storage/database
```

La incorporación de persistencia, autenticación o nuevos providers debe responder a un caso real y no anticiparse en V1.

---

## 24. Assets y almacenamiento futuro

Regla general:

> Los assets propios del build viven con la aplicación; los assets de contenido grandes, dinámicos o generados pueden migrar a object storage cuando exista una razón operacional.

Camino previsto:

```text
Astro assets
→ si volumen/peso lo justifica
Cloudflare R2
→ si transformaciones dinámicas lo justifican
Cloudflare Images
```

---

## 25. Decisiones actuales, previstas y diferidas

### 25.1 V1 obligatoria

- Astro + TypeScript + Tailwind CSS 4.
- Static build.
- Workers Static Assets.
- Worker `/api/contact`.
- Component architecture.
- Signal Editorial.
- `/ui`.
- ES + EN.
- Light default + Dark persistente.
- Content Collections para Projects.
- Turnstile.
- Resend.
- WAF / DDoS / rate limiting / HTTPS.
- Security headers y CSP progresiva.
- Cloudflare Web Analytics.
- Clarity.
- Search Console.
- Testing y release gates definidos.

### 25.2 Previsto, no implementar todavía

- R2.
- Cloudflare Images.
- Tools.
- PostHog.
- CRM adapter.
- APIs de IA.

### 25.3 Diferido hasta necesidad real

- Base de datos.
- Autenticación.
- CMS.
- SSR general.
- React.
- Sistema de usuarios.
- Backend persistente.

---

## 26. Guardrails para coding agents

Durante V1 el agente no debe, salvo aprobación explícita:

- reescribir el Copy Maestro;
- cambiar la dirección de Signal Editorial;
- introducir un framework UI externo;
- instalar React preventivamente;
- introducir CMS, DB o autenticación;
- convertir Astro a SSR general;
- añadir R2, Images o PostHog solo porque estén contemplados como evolución;
- romper las fronteras de dependencia para resolver imports rápidamente;
- duplicar componentes Light/Dark;
- hardcodear secrets;
- acoplar el formulario directamente a Resend desde la UI;
- crear capas, entidades o adapters vacíos para usos hipotéticos.

Cuando una decisión no esté definida, debe preferirse la solución más simple que respete esta arquitectura y elevar únicamente las decisiones que cambien el contrato del sistema.

---

## 27. Decisiones operativas que pueden cerrarse durante implementación

No bloquean la arquitectura:

- versión exacta de paquetes al inicializar el repositorio;
- naming final del subdominio de Resend;
- umbral exacto de rate limiting;
- CSP final después de observar integraciones reales;
- `max-age` de HSTS después de estabilizar producción;
- detalle de consentimiento de Clarity;
- qué asset concreto permanece en repo o pasa a R2;
- pequeños ajustes de naming interno de folders;
- baselines finales de visual regression.

Estas decisiones no pueden usarse como excusa para modificar los principios arquitectónicos aprobados.

---

## 28. Definición final

Edhutech V1 se implementa como un **monolito modular Astro, static-first, orientado a contenido y componentes, con ES/EN, Light/Dark, Signal Editorial como UI System, pequeñas capacidades dinámicas mediante Cloudflare Workers, Cloudflare como capa de edge y seguridad, y una ruta de evolución explícita hacia herramientas y almacenamiento adicional sin introducir esa complejidad antes de necesitarla.**
