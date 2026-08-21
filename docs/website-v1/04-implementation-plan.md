# Edhutech — Implementation Plan

> Versión 1.0 · 21 de agosto de 2026  
> Estado: plan de implementación V1 para ejecución gobernada con Nerv 0.3.1.

## 1. Propósito

Este documento define **en qué orden se construye Edhutech V1, qué dependencias existen y qué debe ser verdadero antes de avanzar o publicar**.

No sustituye los Work Items de Nerv y no intenta predefinir todos los Tasks. El plan trabaja un nivel por encima:

```text
Objetivo V1
→ fases
→ resultados esperados
→ dependencias
→ exit gates
→ release gate
→ lanzamiento
```

Nerv utiliza este plan como fuente de dirección para proponer y materializar unidades de trabajo coherentes durante la ejecución.

---

## 2. Fuentes de verdad

La implementación utiliza cuatro documentos:

1. `01-copy-master.md` — contenido y arquitectura editorial.
2. `02-design-system-signal-editorial.md` — sistema visual.
3. `03-technical-architecture.md` — arquitectura técnica.
4. `04-implementation-plan.md` — secuencia de ejecución.

### 2.1 Regla de autoridad

- El plan no autoriza a modificar el copy aprobado.
- El plan no autoriza a rediseñar Signal Editorial.
- El plan no autoriza a cambiar la arquitectura técnica por conveniencia local.
- Si durante la implementación aparece una decisión que modifica una fuente de verdad, primero debe actualizarse el documento correspondiente y luego continuar la ejecución.

---

## 3. Objetivo de V1

Construir, validar y publicar la nueva web de **Edhutech** como presencia profesional de **Edhú Nuñez — AI Product Builder**, utilizando todo el alcance editorial aprobado, Signal Editorial, Astro y la arquitectura técnica definida.

V1 se considera completada cuando:

- todo el contenido aprobado en `01-copy-master.md` tiene una representación funcional en el sitio;
- español e inglés están disponibles en el lanzamiento;
- Light Theme es la experiencia predeterminada y Dark Theme funciona de forma persistente;
- los principales proyectos cuentan con evidencia y casos navegables suficientes para sostener el posicionamiento;
- el formulario de contacto funciona de extremo a extremo;
- el sitio supera el Release Gate definido en este documento;
- staging ha sido aprobado antes de producción;
- las URLs antiguas relevantes están migradas mediante 301;
- producción queda accesible en `edhutech.com` con observabilidad básica activa.

---

## 4. Alcance V1

### 4.1 Páginas

Se implementa **todo el alcance del Copy Maestro**, incluyendo:

```text
/
├── /servicios
│   ├── /servicios/construccion-productos
│   ├── /servicios/acompanamiento-producto
│   ├── /servicios/soluciones-web
│   └── /servicios/formacion
├── /proyectos
│   ├── /proyectos/producto-ux-ia
│   ├── /proyectos/soluciones-web
│   └── /proyectos/[slug]
├── /trayectoria
└── /contacto
```

Y sus equivalentes en inglés bajo `/en/` con slugs traducidos.

También se incluye:

```text
/ui
/404
```

### 4.2 Capacidades

- Signal Editorial implementado como sistema reutilizable.
- Responsive.
- Light/Dark.
- ES/EN.
- SEO técnico.
- Structured data acordado.
- Formulario Contacto.
- Cloudflare Turnstile.
- Worker `/api/contact`.
- Resend.
- Cloudflare edge/security.
- Cloudflare Web Analytics.
- Microsoft Clarity.
- Google Search Console.
- Testing y QA definidos.
- Staging/preview.
- Redirects 301.
- Producción.

### 4.3 Fuera de alcance V1

- CMS.
- Base de datos.
- Autenticación.
- Login o cuentas.
- Tools públicos nuevos.
- Cotizadores/calculadoras.
- PostHog.
- Cloudflare R2 salvo necesidad real descubierta durante media integration.
- Cloudflare Images salvo necesidad real.
- React salvo aprobación explícita por una interacción concreta.
- SSR general.
- Storybook.

---

## 5. Contenido V1

### 5.1 Copy

El español de `01-copy-master.md` se implementa como contenido aprobado. La ejecución no debe reescribirlo ni “mejorarlo” automáticamente.

La versión inglesa se produce como localización equivalente, conservando:

- intención;
- jerarquía;
- significado;
- tono profesional y directo;
- estructura de cada página.

La traducción inglesa no debe retroalimentar cambios al copy español salvo decisión editorial explícita.

### 5.2 Proyectos requeridos

La V1 debe cubrir como mínimo los proyectos ya presentes en el Copy Maestro y los casos adicionales acordados que fortalecen el posicionamiento.

#### Producto / UX / IA

- **Nerv** — producto propio, IA, open source.
- **Grupo Romero** — producto, UX y prototipado con IA.
- **LetyMind** — startup, producto, estrategia y desarrollo.
- **FIM+** — producto / plataforma educativa / implementación.
- **Nutri H — Inventario** — sistema de inventario construido con coding agents/OpenCode como caso de construcción asistida por IA.

#### Soluciones web

- **FIM+** — LMS / plataforma educativa.
- **Nutri H — Ecommerce** — WooCommerce y operación comercial.
- **NeoDoctor** — directorio.
- **MIG** — sitio corporativo.

### 5.3 Casos adicionales

Edhutech cuenta con más ecommerce y proyectos web. Antes de cerrar la fase de Projects se podrá añadir **1–2 casos adicionales** cuando:

- mejoren claramente la diversidad o calidad del portafolio;
- existan imágenes/evidencia suficientes;
- el aporte de Edhú pueda explicarse con precisión;
- no retrasen el Release Gate.

No son bloqueantes si el conjunto mínimo anterior ya cumple la función del portafolio.

### 5.4 Nutri H como dos casos

`Nutri H — Ecommerce` y `Nutri H — Inventario` se consideran casos distintos porque resuelven problemas diferentes y representan capacidades diferentes.

Si el Copy Maestro necesita una **adición mínima** para distinguir ambos casos, se actualiza de forma controlada antes de materializar el contenido de Projects. No se reescribe el copy validado existente por este motivo.

---

## 6. Estrategia general de implementación

Orden principal:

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
F5 Projects System & Cases
        ↓
F6 Trajectory & Contact
        ↓
F7 English Localization
        ↓
F8 Quality, SEO & Security
        ↓
F9 Production Infrastructure & Staging
        ↓
F10 Migration & Launch
```

La secuencia define dependencias lógicas, no obliga a que cada fase sea exactamente un Work Item.

---

# F0 — Repository & Foundation

## Objetivo

Establecer un repositorio Astro limpio y una base técnica capaz de soportar el resto de V1 sin reestructuraciones grandes posteriores.

## Alcance

- Inicializar Astro + TypeScript.
- Tailwind CSS 4 + `@tailwindcss/vite`.
- TypeScript `strict`.
- Estructura base definida en Technical Architecture.
- Aliases.
- `global.css`.
- Fuentes necesarias.
- Configuración básica de formatter/lint.
- Test tooling base.
- `content.config.ts` base.
- Configuración Cloudflare/Wrangler mínima necesaria para build local y futura publicación.
- Scripts npm/pnpm definidos por el package manager elegido en el repo.
- `.gitignore` y manejo de variables locales.

## Dependencias

Ninguna fase anterior.

## Exit Gate

- Dependencias instaladas sin errores.
- `astro check` pasa.
- lint/format base operativo.
- `astro build` pasa.
- estructura del proyecto refleja las fronteras aprobadas.
- no se ha incorporado React, CMS, DB ni otra infraestructura fuera de alcance.
- repositorio queda limpio y preparado para construir UI.

---

# F1 — Signal Editorial UI System

## Objetivo

Convertir Signal Editorial en componentes y tokens reales antes de utilizarlo masivamente en las páginas.

## Alcance

- Paleta y tokens semánticos.
- Tipografías y escala.
- Theme Light/Dark.
- Tone `default` / `inverse`.
- Logo/isotipo.
- Button.
- Links.
- Tag/metadatos.
- Container.
- Section.
- Header.
- Footer.
- LanguageSwitcher.
- ThemeToggle.
- CTA pattern.
- CornerLine.
- tarjetas/patrones necesarios para servicios y proyectos.
- `/ui`.
- responsive fundamental de componentes.
- estados hover/focus/disabled donde corresponda.
- reduced motion.

## Dependencias

F0 completada.

## Exit Gate

- `/ui` muestra componentes reales, no mocks duplicados.
- Light y Dark funcionan en los componentes representativos.
- Tone default/inverse funciona sin duplicar componentes.
- teclado y focus son utilizables.
- Signal Editorial es reconocible sin depender de adornos no definidos.
- el sistema puede soportar Home sin crear una segunda capa de estilos ad hoc.
- aprobación visual inicial contra `02-design-system-signal-editorial.md`.

---

# F2 — Application Shell

## Objetivo

Implementar las capacidades transversales que todas las páginas necesitan.

## Alcance

- `BaseLayout`.
- Header/Footer globales.
- routing ES y EN base.
- route registry tipado.
- LanguageSwitcher funcional entre rutas equivalentes.
- Theme persistence.
- aplicación temprana del theme para evitar flash incorrecto.
- SEO helper/layout.
- canonical.
- hreflang foundation.
- global Open Graph defaults.
- 404.
- sitemap foundation.
- robots foundation.
- structured data foundation.

## Dependencias

F1 completada.

## Exit Gate

- existe una página de prueba ES y su equivalente EN usando el mismo shell.
- Light es default en primera visita.
- Dark persiste al navegar y recargar.
- LanguageSwitcher no depende de reemplazos manuales de strings.
- canonical/hreflang se generan desde la misma fuente de rutas.
- 404 funciona localmente.

---

# F3 — Home

## Objetivo

Construir la experiencia principal de Edhutech y validar por primera vez contenido, diseño y arquitectura trabajando juntos.

## Alcance

Todo el contenido Home de `01-copy-master.md`:

```text
Header
→ Hero
→ Organizaciones
→ Producto, tecnología y negocio
→ Servicios
→ Proyectos seleccionados
→ CTA final
→ Footer
```

La versión española se implementa primero en esta fase.

## Proyectos Home

Se mantiene la selección aprobada del Copy Maestro:

- Nerv.
- Grupo Romero.
- LetyMind.

## Dependencias

F2 completada.

## Exit Gate

- copy español implementado sin reescrituras sustanciales.
- composición responsive aprobable en mobile y desktop.
- Light y Dark mantienen identidad.
- CTAs y navegación funcionan.
- proyectos consumen modelo/componentes reutilizables, no contenido duplicado cuando el sistema ya exista.
- no aparecen colores/tokens arbitrarios fuera de Signal Editorial.
- revisión visual de Home aprobada como referencia de calidad para las páginas siguientes.

---

# F4 — Services

## Objetivo

Completar el recorrido comercial de Edhutech en español.

## Alcance

```text
/servicios
/servicios/construccion-productos
/servicios/acompanamiento-producto
/servicios/soluciones-web
/servicios/formacion
```

Incluye:

- copy completo aprobado;
- precios referenciales donde corresponden;
- modos de trabajo;
- proyectos/experiencia relacionada;
- CTA hacia Contacto;
- estructura accesible y responsive.

## Dependencias

F3 completada y UI estable.

## Exit Gate

- todas las rutas de servicios existen.
- no hay duplicación innecesaria de patrones.
- copy coincide con fuente aprobada.
- precios y modalidades se presentan correctamente.
- navegación entre Servicios, Projects y Contacto funciona.
- Light/Dark y responsive completos en el recorrido.

---

# F5 — Projects System & Cases

## Objetivo

Construir un sistema de proyectos escalable y poblar el portafolio V1 con evidencia suficiente.

## Parte A — Sistema

- Project Content Collection.
- schema validado.
- `projectId` estable entre locales.
- Project entity.
- ProjectCard.
- ProjectLayout.
- metadata de proyecto.
- media/gallery pattern según necesidad real.
- related projects cuando aporte valor.
- portafolio Producto/UX/IA.
- portafolio Soluciones web.
- página individual `[slug]`.

## Parte B — Contenido mínimo

Casos requeridos:

- Nerv.
- Grupo Romero.
- LetyMind.
- FIM+.
- Nutri H — Ecommerce.
- Nutri H — Inventario.
- NeoDoctor.
- MIG.

Se pueden añadir 1–2 casos adicionales si cumplen los criterios definidos en la sección 5.3.

## Dependencias

- F4 completada.
- assets/evidencia mínima disponible.
- cualquier ajuste editorial necesario para Nutri H Inventory aprobado antes de materializar ese caso.

## Exit Gate

- los proyectos se generan desde Content Collections.
- los casos no hardcodean metadata duplicada en varias páginas.
- Home y portafolios pueden consumir la misma fuente estructurada.
- cada CTA `Ver proyecto` de V1 tiene un destino válido.
- cada caso distingue contexto, aporte, construcción, resultado y evidencia sin inventar impacto.
- media funciona responsive.
- rutas y slugs son estables.

---

# F6 — Trajectory & Contact

## Objetivo

Completar el recorrido de credibilidad personal y la conversión comercial en español.

## Parte A — Trayectoria

Implementar `/trayectoria` según Copy Maestro:

- Hero.
- experiencia construyendo productos.
- formación y ecosistema.
- hitos.
- CTA final.
- structured data `ProfilePage` / `Person` cuando corresponda.

## Parte B — Contacto

Implementar `/contacto` y la capacidad dinámica completa:

```text
ContactForm
→ validation
→ Turnstile
→ /api/contact
→ server validation
→ Resend
```

Incluye:

- estados loading/success/error;
- ES inicialmente;
- honeypot si se mantiene;
- idempotencia;
- secrets;
- logging sin PII innecesaria;
- rate limiting básico en entorno adecuado.

## Dependencias

F5 completada.

Para pruebas reales de Resend/Turnstile puede requerirse configuración Cloudflare parcial antes de F9; esto no cambia el orden conceptual de fases.

## Exit Gate

- Trayectoria coincide con contenido aprobado.
- Contacto valida client y server.
- Turnstile se verifica server-side.
- Resend no se importa desde frontend.
- email real llega al destinatario esperado en entorno de prueba/staging.
- `Reply-To` usa el email enviado por la persona.
- retries no provocan duplicados previsibles.
- errores públicos no filtran información interna.

---

# F7 — English Localization

## Objetivo

Completar la versión inglesa de **todo V1** sin duplicar UI ni crear una segunda aplicación.

## Alcance

- Home.
- Services y cuatro servicios.
- Projects general.
- dos portafolios.
- todos los casos V1.
- Trajectory.
- Contact.
- metadata SEO.
- navegación/global UI.
- estados del formulario.
- alt text y labels accesibles.

## Dependencias

Las estructuras españolas deben estar estabilizadas para evitar traducir contenido todavía cambiante.

## Exit Gate

- cada ruta V1 española tiene contraparte inglesa cuando corresponde.
- LanguageSwitcher lleva a la contraparte semántica correcta.
- ningún contenido inglés significativo depende de traducción runtime.
- canonical y hreflang son recíprocos.
- todos los casos V1 tienen representación inglesa.
- Contact funciona también desde `/en/contact`.

---

# F8 — Quality, SEO & Security

## Objetivo

Ejecutar una validación integral del sistema completo. La calidad se trabaja desde cada Work; esta fase es el gate transversal final antes de staging público aprobado.

## 8.1 Código

- format check.
- lint.
- `astro check`.
- unit tests relevantes.
- production build.
- dependency-boundary checks.

## 8.2 Funcional

- navegación completa ES.
- navegación completa EN.
- LanguageSwitcher.
- Light default.
- Dark persistence.
- mobile navigation.
- Projects.
- 404.
- Contact.
- external links importantes.

## 8.3 Accesibilidad

- axe sobre páginas representativas.
- ningún issue `critical` o `serious` conocido sin justificación aprobada.
- keyboard review.
- focus visible.
- headings.
- alt text.
- reduced motion.
- contraste.
- áreas táctiles.

## 8.4 SEO

- titles/descriptions.
- canonical.
- hreflang.
- sitemap.
- robots.
- Open Graph.
- structured data.
- breadcrumbs donde corresponde.
- links internos.

## 8.5 Seguridad

- secrets fuera de Git/frontend.
- Turnstile.
- rate limit.
- WAF/edge rules preparadas.
- security headers.
- CSP validada inicialmente en Report-Only o modo acordado.
- HTTPS requirements definidos para staging/production.

## 8.6 Visual

- `/ui` aprobado.
- Home desktop/mobile.
- páginas representativas de servicios y proyectos.
- Light/Dark.
- visual regression baseline donde ya exista diseño aprobado.

## Exit Gate

Cumplir el **Release Gate B** descrito en la sección 12, excepto configuraciones que solo pueden confirmarse sobre infraestructura production-like y que se completan en F9.

---

# F9 — Production Infrastructure & Staging

## Objetivo

Desplegar una versión production-like en staging/preview y validar la infraestructura real antes de tocar el dominio de producción.

## Alcance

### Cloudflare

- Workers Static Assets.
- routing selectivo `/api/*`.
- custom 404.
- secrets.
- DNS/hostname de staging según estrategia elegida.
- TLS.
- WAF.
- rate limiting.
- logging.

### Resend

- dominio/subdominio verificado.
- API key restringida.
- sender real.
- prueba end-to-end.

### Turnstile

- site key/secret correctos por entorno.
- Siteverify funcionando.

### Analytics

- Cloudflare Web Analytics.
- Microsoft Clarity con configuración/consentimiento correspondiente.

### SEO

Staging debe evitar indexación accidental cuando sea necesario.

## Dependencias

F8 suficientemente estable para desplegar candidato real.

## Exit Gate

- staging/preview accesible.
- experiencia completa revisada en URL real.
- formulario real funciona.
- no existen secrets filtrados.
- logs operativos útiles y sin PII innecesaria.
- seguridad básica activa.
- analytics se verifica sin degradación evidente.
- CSP se ajusta con dependencias reales.
- revisión humana de staging aprobada.

---

# F10 — Migration & Launch

## Objetivo

Migrar `edhutech.com` desde el sitio anterior a Edhutech V1 sin perder URLs relevantes ni publicar un sistema no verificado.

## Parte A — Inventario y redirects

- inventariar URLs actuales de WordPress.
- identificar equivalentes nuevos.
- definir 301.
- no redirigir indiscriminadamente URLs diferentes a Home.
- validar redirects antes de producción.

## Parte B — Pre-launch

- production build final.
- suite crítica.
- validación ES/EN.
- validación Light/Dark.
- validación Contact.
- metadata final.
- sitemap final.
- robots final.
- noindex retirado de producción.
- DNS plan confirmado.

## Parte C — Launch

- desplegar producción.
- asociar `edhutech.com`.
- HTTPS confirmado.
- smoke tests inmediatos.
- 301 comprobados.
- formulario real comprobado.
- analytics comprobadas.

## Parte D — Search

- Search Console.
- sitemap submission.
- revisión de indexación.

## Parte E — Post-launch

- revisar logs/errores.
- revisar formularios.
- revisar Core Web Vitals y tráfico.
- activar HSTS solo después de confirmar estabilidad HTTPS.
- resolver regresiones reales sin introducir cambios de alcance innecesarios.

## Exit Gate

- producción disponible y estable.
- Release Gate completo.
- redirecciones críticas correctas.
- contacto funcional.
- Search Console y sitemap listos.
- no quedan blockers conocidos de seguridad, SEO, accesibilidad o navegación.

---

## 7. Dependencias principales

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

Reglas adicionales:

- Projects System debe existir antes de poblar casos a escala.
- i18n foundation existe temprano, pero la traducción completa espera a que el español se estabilice.
- Contact necesita infraestructura parcial real para validación end-to-end, aunque el hardening final ocurra en F9.
- Launch nunca precede staging aprobado.

---

## 8. Estrategia de contenido y assets

### 8.1 Copy

- Español primero durante construcción de cada página.
- Inglés completo antes del Release Gate.
- No usar lorem ipsum en páginas que ya tienen copy aprobado salvo scaffolding temporal de muy corta duración.

### 8.2 Evidencia de proyectos

Antes de cerrar un caso debe existir una carpeta/registro de assets suficiente para sostenerlo:

- screenshots;
- logos cuando se puedan usar;
- links externos;
- repositorios públicos cuando corresponda;
- visuales/prototipos;
- evidencia de resultado disponible.

No se inventan métricas para completar una tarjeta.

### 8.3 Media

Empezar con assets del repo/Astro. Migrar un asset a R2 solo si peso, volumen o ciclo de vida lo justifican durante implementación.

---

## 9. Staging / preview

Staging es obligatorio antes del cambio de producción.

Objetivos:

- probar dominio/HTTPS real;
- comprobar Workers Static Assets;
- comprobar `/api/contact`;
- comprobar Resend y Turnstile;
- verificar CSP;
- revisar WAF/rate limiting sin falsos positivos graves;
- probar analytics;
- revisar mobile real;
- permitir aprobación humana final.

El mecanismo exacto de hostname puede resolverse durante implementación, pero debe representar razonablemente la configuración final de producción.

---

## 10. Estrategia de testing durante ejecución

Los tests no se reservan para F8.

Cada Work debe añadir o actualizar las validaciones correspondientes a lo que modifica.

### Durante desarrollo

```text
format
lint
astro check
relevant unit tests
build
focused E2E when applicable
```

### Antes de Close de un Work

La validación debe comprobar el resultado funcional del Work, no solo que el código compile.

### Antes de release

Suite integrada completa según Release Gate.

---

## 11. Estrategia visual

Signal Editorial no se valida solo al final.

Secuencia:

```text
/ui
→ Home
→ patrones repetidos
→ páginas restantes
→ regression baseline
```

La Home funciona como primera prueba de integración completa entre:

- copy;
- grid;
- typography;
- imagery;
- Light/Dark;
- CornerLine;
- responsive;
- components.

Una vez aprobados los patrones principales, las páginas posteriores deben reutilizarlos en vez de inventar composiciones incompatibles.

---

## 12. Release Gate V1 — Opción B equilibrada

La publicación está bloqueada por problemas objetivos. Las métricas de score son objetivos de calidad, no números absolutos que mantengan un Work abierto artificialmente.

### 12.1 Código — obligatorio

- format check correcto.
- lint sin errores bloqueantes.
- `astro check` correcto.
- production build correcto.
- tests relevantes correctos.
- sin violaciones conocidas de fronteras arquitectónicas importantes.

### 12.2 Funcional — obligatorio

- todas las rutas V1 funcionan.
- ES funciona.
- EN funciona.
- LanguageSwitcher funciona.
- Light default funciona.
- Dark persiste.
- mobile navigation funciona.
- formulario funciona end-to-end.
- 404 funciona.
- CTAs principales y enlaces críticos funcionan.

### 12.3 Accesibilidad — obligatorio

- sin issues axe `critical` o `serious` conocidos sin resolución/aprobación.
- keyboard usable.
- focus visible.
- headings semánticos.
- alt correcto.
- reduced motion respetado.
- contraste conforme al sistema.

### 12.4 SEO — obligatorio

- title/description.
- canonical.
- hreflang ES/EN.
- sitemap.
- robots.
- Open Graph.
- structured data previsto.
- 301 relevantes.
- noindex accidental ausente de producción.

### 12.5 Seguridad — obligatorio

- secrets protegidos.
- HTTPS.
- Turnstile server-side.
- rate limiting del formulario.
- WAF/capa Cloudflare configurada.
- security headers.
- CSP validada y en el estado de enforcement acordado para launch.
- errores públicos sin datos sensibles.

### 12.6 Diseño — obligatorio

- `/ui` aprobado.
- Signal Editorial respetado.
- mobile y desktop revisados.
- Light/Dark revisados.
- no existen componentes claramente fuera del lenguaje visual aprobado.

### 12.7 Quality Targets — deseables, no blockers absolutos

- Lighthouse Performance alrededor de 90+.
- Accessibility / SEO / Best Practices idealmente 95+.
- Core Web Vitals en verde.
- peso de imágenes y JS razonable.
- no regresiones visuales relevantes.

Una variación menor de score no justifica por sí sola bloquear el lanzamiento si no corresponde a un problema real.

---

## 13. Definition of Done de una fase

Una fase se considera completa cuando:

1. su resultado esperado existe en el repositorio;
2. las dependencias y fronteras arquitectónicas se respetan;
3. las validaciones relevantes pasan;
4. el resultado puede demostrarse, no solo inferirse por código;
5. no quedan blockers conocidos dentro de su alcance;
6. el siguiente bloque puede comenzar sin asumir trabajo incompleto oculto.

---

## 14. Uso con Nerv 0.3.1

### 14.1 Rol del plan

Este documento es un **plan de implementación**, no un listado de Work Items.

Nerv debe utilizarlo para identificar la siguiente unidad coherente pendiente y proponer el Work correspondiente.

### 14.2 No pre-materializar todo el roadmap

No se deben crear de antemano todos los Works de F0–F10.

Flujo esperado:

```text
leer estado actual del repo
→ identificar siguiente outcome pendiente
→ propuesta de Work
→ aprobación humana
→ materialización
→ Tasks
→ ejecución
→ validación
→ Review
→ Close
→ reevaluar plan y repo
```

### 14.3 Tamaño de Work

Evitar un mega-Work como:

```text
Build Edhutech V1
```

con decenas de Tasks.

Una buena unidad debe producir un estado del repositorio que pueda revisarse y cerrarse de forma significativa.

El plan permite que una fase produzca uno o varios Works según lo que el agente encuentre realmente.

### 14.4 Source-of-truth discipline

Si un Work descubre una nueva decisión de producto, diseño o arquitectura que debe persistir:

```text
actualizar fuente de verdad correspondiente
→ revisar consistencia
→ continuar ejecución
```

No dejar decisiones estructurales únicamente enterradas dentro de la conversación o el Work.

### 14.5 No implementar futuro por anticipación

Nerv debe distinguir entre:

```text
V1 obligatory
```

y:

```text
future-ready / deferred
```

No crear R2, Tools, PostHog, DB, CMS o React porque el Technical Architecture explique cómo podrían incorporarse en el futuro.

---

## 15. Orden sugerido de los primeros outcomes

Sin convertirlos todavía en IDs de Work:

1. Repositorio Astro funcional y validado.
2. Signal Editorial base + `/ui`.
3. Application Shell + Theme + i18n routing.
4. Home española completa.
5. Recorrido de Services.
6. Project system.
7. Project content/cases.
8. Trajectory.
9. Contact end-to-end.
10. English localization completa.
11. Integrated quality.
12. Staging infrastructure.
13. Migration/launch.

El agente puede proponer fronteras diferentes cuando el estado real del repo muestre una unidad más coherente, siempre respetando dependencias y outcomes.

---

## 16. Post-launch inmediato

Después del lanzamiento se realiza una revisión corta basada en datos reales:

- formularios recibidos;
- errores Worker;
- broken links no detectados;
- Search Console;
- Core Web Vitals;
- Clarity;
- Cloudflare Web Analytics;
- posibles falsos positivos de WAF/rate limit;
- UX móvil observada.

Los ajustes derivados se convierten en nuevos Works; no forman parte retroactivamente del scope de V1 salvo defectos de lanzamiento.

---

## 17. Evolución posterior

Después de estabilizar V1 pueden evaluarse iniciativas independientes como:

- nuevas piezas de portafolio;
- case study técnico público de la construcción de Edhutech;
- starter/template Astro neutral derivado de aprendizajes del proyecto, sin publicar Signal Editorial ni activos distintivos de marca;
- cotizador;
- calculadoras/herramientas SEO/comerciales;
- PostHog para funnels/product analytics;
- R2/Images;
- CRM;
- funcionalidades con IA.

Estas iniciativas requieren su propio alcance y no se consideran deuda de V1.

---

## 18. Definición final del plan

La implementación de Edhutech V1 avanzará **desde una base técnica pequeña y validable hacia el sitio completo**, estabilizando primero el sistema visual y las capacidades transversales, construyendo luego los recorridos de contenido, incorporando inglés antes del lanzamiento y usando staging como gate obligatorio antes de producción.

Nerv gobierna las unidades de ejecución; este plan gobierna **la dirección, dependencias, resultados y condiciones de terminado**.
