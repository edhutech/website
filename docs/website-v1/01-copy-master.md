# Edhutech — Copy Master

> Version 1.4 · September 9, 2026
> Status: approved editorial source for Edhutech Website V1.  
> Repository language policy: development documentation is written in English. Approved Spanish website copy remains in Spanish and must not be rewritten unless an active Work explicitly authorizes localization or editorial changes.

---

## 1. Purpose

This document is the editorial source of truth for `edhutech.com`.

It defines:

- positioning;
- brand/person relationship;
- information architecture;
- content hierarchy;
- SEO editorial intent;
- approved Spanish copy;
- project/case-study editorial rules;
- contact and about content;
- the Blog's editorial role and route ownership.

Technical implementation details are subordinate to `03-technical-architecture.md`. Visual implementation is subordinate to `02-design-system-signal-editorial.md`.

### 1.1 Language policy

All explanatory documentation in this file is written in English.

Spanish text explicitly presented as website copy is **localized product content** and remains in Spanish for V1 until the English localization is intentionally produced.

Agents must not translate, shorten, "improve", reinterpret, or normalize approved Spanish copy during implementation unless the active Work explicitly authorizes it.

---

# 2. Site foundations

## Positioning

Edhutech is the professional brand of **Edhú Nuñez**, an **AI Product Builder** who combines product, technology, and business to turn problems and ideas into functional digital products.

The site must explicitly connect both names:

- **Edhutech** identifies the brand and website.
- **Edhú Nuñez** identifies the person who leads and supports it.

They are not independent identities.

AI is primarily communicated as a capability used throughout product creation: definition, exploration, design, prototyping, development, and validation. The site must not imply that every resulting product contains AI functionality and must not position Edhú as an AI Engineer.

The general brand frame is:

> **Producto, tecnología y negocio.**

The projected professional evolution is:

> **AI Product Builder → Product Engineer**

The target market is Latin America.

The Home must first establish Edhú as an AI Product Builder, then explain how people can work with him, and finally use projects as evidence of execution.

Communication hierarchy:

1. Product building using AI during the process.
2. Product advisory / accompaniment.
3. Web solutions.
4. Training and ecosystem participation as complementary experience.

## Brand, person, and social identity

| Element | Approved use |
|---|---|
| Brand/site name | **Edhutech** |
| Person | **Edhú Nuñez** |
| Social handle | **@edhutech** |
| Primary domain | **edhutech.com** |
| Professional positioning | **AI Product Builder** |

Visible brand spelling is always **Edhutech**. Lowercase `edhutech` is reserved for URLs, domains, handles, and technical identifiers where appropriate.

---

# 3. Content SEO strategy

Editorial SEO distinguishes positioning language from search language.

- **Construction/building** expresses the professional identity.
- **Development** can appear as complementary search language around digital products.
- **AI** describes a differentiated working capability, not a mandatory feature of every output.
- **Product, technology, and business** are complementary dimensions of the practice.
- **Blog** supports topical authority, discoverability, and recurring publication around real product-building practice.

## 3.1 Topic ownership

| Page | Primary role |
|---|---|
| Home | Brand, Edhú Nuñez, AI Product Builder |
| Product Building | Product development/building intent |
| Product Advisory | Product consulting/advisory intent |
| Web Solutions | Web design/development intent |
| Training | Product, entrepreneurship, and AI training intent |
| AI Product Builder portfolio | Evidence of AI-assisted building and product experience |
| Web Portfolio | Evidence of web work |
| About | Credibility and professional history |
| Blog | Editorial authority around product, technology, AI-assisted building, and practical lessons |
| Blog Article | Own the specific question/topic addressed by that article |
| Contact | Conversion; no independent commercial keyword target |

No search volume, ranking, or difficulty assumption may be fabricated.

## 3.2 On-page SEO matrix

Existing approved titles and H1s remain valid. Blog titles are intentionally not finalized here until editorial copy is approved.

| URL | Editorial role | SEO title/H1 status |
|---|---|---|
| `/` | Brand + AI Product Builder | Approved |
| `/servicios` | Commercial routing | Approved |
| `/servicios/construccion-productos` | Product building | Approved |
| `/servicios/acompanamiento-producto` | Product advisory | Approved |
| `/servicios/soluciones-web` | Web solutions | Provisional keyword validation remains |
| `/servicios/formacion` | Training | Provisional keyword validation remains |
| `/proyectos` | Evidence routing | Approved |
| `/proyectos/ai-product-builder` | AI Product Builder evidence | Approved |
| `/proyectos/soluciones-web` | Web evidence | Approved |
| `/proyectos/[slug]` | Individual case | Defined per case |
| `/productos` | Product catalog | Approved |
| `/productos/nerv` | Individual product | Approved |
| `/blog` | Editorial index | Final title/H1 pending editorial approval |
| `/blog/[slug]` | Individual article | Defined per article |
| `/sobre-mi` | Professional credibility | Approved |
| `/contacto` | Conversion | Approved |

## 3.3 Structured-data editorial rules

Use structured data only when it matches visible, verifiable content.

Approved direction:

- `WebSite` on Home.
- `Person` for Edhú Nuñez.
- `ProfilePage` on `/sobre-mi`.
- `BreadcrumbList` on suitable internal pages.
- `Service` when it genuinely describes visible service content.
- `Blog` on the Blog index when implemented.
- `BlogPosting` on individual published articles.

Do **not** present Edhutech as an `Organization` until that identity is actually established as distinct from the professional brand.

---

# 4. Site architecture

Spanish is the default locale and has no locale prefix.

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

English equivalents live under `/en/` with translated slugs where needed:

```text
/en/
/en/services
/en/services/product-building
/en/services/product-advisory
/en/services/web-solutions
/en/services/training
/en/projects
/en/projects/ai-product-builder
/en/projects/web-solutions
/en/projects/[slug]
/en/blog
/en/blog/[slug]
/en/trajectory
/en/contact
```

The Blog route name remains `blog` in both locales.

## Primary navigation

Spanish launch navigation:

- **Servicios**
- **Proyectos**
- **Productos**
- **Sobre mí**
- CTA: **Conversemos**

`/contacto` remains the CTA destination rather than a standalone primary-nav label.

ES/EN remains a utility language control rather than a primary content destination. Blog routes and content remain active but Blog is excluded from primary navigation.

---

# 5. Approved Spanish website copy

Everything in this section is localized user-facing content and remains in Spanish until explicitly localized.

---

# Página: Home

URL: `/`

## Objetivo editorial

Explain what Edhú builds, establish credible experience, present services, and demonstrate the positioning through selected projects.

## Orden de secciones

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

## 1. Header

### Navegación

- **Servicios**
- **Proyectos**
- **Productos**
- **Sobre mí**

### CTA

**Conversemos**

## 2. Hero

### Eyebrow

**Edhú Nuñez · AI Product Builder**

### Título

**Construyo productos digitales utilizando IA.**

### Texto

Combino producto, tecnología y negocio para transformar problemas e ideas en productos digitales funcionales, utilizando IA durante el proceso de definición, diseño y construcción.

### Acciones

- **Ver servicios**
- **Explorar proyectos**

## 3. Organizaciones

The existing approved organization/logo treatment remains unchanged. Organizations must be grouped or contextualized so they are not all presented as clients.

## 4. Producto, tecnología y negocio

### Título

**Producto, tecnología y negocio**

The approved Spanish body copy for this section remains unchanged from the current Copy Master.

### CTA

**Ver trayectoria**

## 5. Servicios

### Eyebrow

**SERVICIOS**

### Título

**¿Cómo puedo ayudarte?**

### Introducción

Trabajo con empresas, organizaciones y equipos de Latinoamérica para definir, construir y mejorar productos, soluciones digitales y experiencias de aprendizaje.

### Servicio 1: Construcción de productos

Convierto necesidades e ideas en productos digitales funcionales, utilizando IA durante su definición, diseño y construcción.

**CTA:** Ver servicio

### Servicio 2: Acompañamiento de producto

Acompaño a equipos de manera continua para definir, priorizar y ejecutar los frentes necesarios para que su producto avance. Dentro de esta página también se ofrece Consultoría para necesidades delimitadas.

**CTA:** Ver servicio

### Servicio 3: Soluciones web

Diseño y desarrollo soluciones web alineadas con los objetivos de cada proyecto: landings, plataformas educativas, ecommerce y directorios.

**CTA:** Ver servicio

### Servicio 4: Formación

Diseño y facilito clases, talleres, mentorías y presentaciones sobre producto, emprendimiento y tecnología para programas y organizaciones.

**CTA:** Ver servicio

### CTA de la sección

**Ver todos**

## 6. Proyectos seleccionados

### Eyebrow

**PROYECTOS**

### Título

**Proyectos seleccionados**

### Introducción

Una selección breve de productos y soluciones que respaldan mi trabajo en producto, tecnología y construcción.

### Nerv

**Producto propio · IA · Open source**

#### Un entorno para construir software con agentes de IA

Construí un entorno local-first que conecta el contexto del producto, las tareas, las decisiones y el repositorio para ayudar a los agentes de IA a trabajar con mayor claridad.

**CTA:** Ver proyecto

### Grupo Romero

**Producto · UX · Prototipado con IA**

#### Mejora de producto a partir de la experiencia digital

Evalué la experiencia digital, identifiqué fricciones y convertí oportunidades de mejora en un prototipo alineado con producto, negocio y viabilidad técnica.

**CTA:** Ver proyecto

### LetyMind

**Startup · Producto · Estrategia · Desarrollo**

#### Construcción y evolución de una startup digital

Cofundé LetyMind y estuve a cargo de producto y tecnología. Lideré y ejecuté la construcción de la primera versión de la plataforma, además de sus landings, automatizaciones e integraciones.

**CTA:** Ver proyecto

### CTA de la sección

**Ver todos**

## 7. CTA final

### Título

**¿Tienes un proyecto o una oportunidad en mente?**

### Texto

Conversemos si necesitas construir un producto, acompañar su evolución, desarrollar una solución web o diseñar una experiencia de formación.

### Botón

**Conversemos**

## 8. Footer

### Descriptor

**Edhutech**

Producto, tecnología y negocio.

Marca profesional de Edhú Nuñez.

### Navegación

- Servicios
- Proyectos
- Blog
- Productos
- Sobre mí
- Redes oficiales: **@edhutech**

### Legal

**© [AÑO] Edhú Nuñez.**

---

# Página: Servicios

URL: `/servicios`

## 1. Hero

### Eyebrow

**SERVICIOS**

### Título

**Servicios para construir productos y soluciones digitales**

### Texto

Trabajo con empresas, organizaciones y equipos que necesitan construir una solución digital, avanzar un producto o desarrollar una experiencia de formación.

## 2. Servicios según la necesidad

### Título

**¿En qué puedo ayudarte?**

### Quieres convertir una idea en un producto

Transformo una necesidad o idea en un producto digital funcional, utilizando IA durante su definición, diseño, prototipado y desarrollo.

**Servicio:** Construcción de productos  
**CTA:** Ver servicio  
**URL:** `/servicios/construccion-productos`

### Necesitas apoyo continuo para avanzar un producto

Acompaño al equipo en decisiones y ejecución de producto según sus prioridades. Para necesidades delimitadas, también se puede contratar una Consultoría dentro de la misma página.

**Servicio:** Acompañamiento de producto  
**CTA:** Ver servicio  
**URL:** `/servicios/acompanamiento-producto`

### Necesitas construir una solución web

Diseño y desarrollo landings, plataformas educativas, ecommerce y directorios alineados con los objetivos y procesos de tu organización.

**Servicio:** Soluciones web  
**CTA:** Ver servicio  
**URL:** `/servicios/soluciones-web`

### Buscas una experiencia de formación

Diseño y facilito clases, talleres, mentorías y presentaciones sobre producto, emprendimiento y tecnología para programas y organizaciones.

**Servicio:** Formación  
**CTA:** Ver servicio  
**URL:** `/servicios/formacion`

## 3. Forma de trabajo

### Eyebrow

**ENFOQUE**

### Título

**Producto, tecnología y negocio en un mismo proceso**

### Texto

Cada proyecto parte de comprender la necesidad, definir el alcance adecuado y encontrar una forma viable de llevarlo a la práctica. Según el servicio, puedo asumir un resultado definido, acompañar al equipo de forma continua o intervenir mediante una consultoría.

### Principios

#### Comprender antes de construir

Partir del problema, los usuarios y los objetivos del proyecto.

#### Definir un alcance viable

Priorizar lo necesario para avanzar sin agregar complejidad innecesaria.

#### Llevarlo a la práctica

Convertir las decisiones en una solución, producto o experiencia concreta.

## 4. CTA final

### Título

**¿No tienes claro qué servicio necesitas?**

### Texto

Cuéntame sobre tu proyecto, necesidad u oportunidad y revisemos cuál es la mejor forma de abordarlo.

### Botón

**Conversemos**

---

# Página de servicio: Construcción de productos

URL: `/servicios/construccion-productos`

## 1. Hero

### Eyebrow

**CONSTRUCCIÓN DE PRODUCTOS**

### Título

**Convierto ideas y necesidades en productos digitales funcionales.**

### Texto

Construyo productos digitales utilizando IA durante su definición, diseño, prototipado y desarrollo. Puedo partir de una idea, evolucionar un producto existente o trabajar sobre una funcionalidad o frente específico.

### CTA

**Cuéntame tu idea**

## 2. Qué puedo hacer por ti

### Título

**De una necesidad a un producto**

### Definir el producto

Convertir una idea o problema en una propuesta clara, con usuarios, objetivos y alcance definidos.

### Diseñar la experiencia

Organizar los flujos principales y crear una interfaz que permita entender cómo funcionará el producto.

### Construir el producto

Desarrollar un prototipo funcional, una primera versión, una funcionalidad o un frente específico según el alcance acordado.

### Evolucionar un producto existente

Recoger aprendizajes, identificar mejoras y construir los siguientes avances del producto.

## 3. Cómo trabajo

### Título

**IA integrada al proceso de construcción**

La IA me permite ampliar mi capacidad para explorar alternativas, organizar información, diseñar experiencias, prototipar y desarrollar. Cada decisión sigue partiendo del problema, los usuarios y los objetivos del producto.

El proceso se adapta al punto en el que se encuentre el producto. Puedo asumir la construcción completa de un alcance definido o colaborar con el equipo existente.

La IA describe mi forma de construir. El producto resultante puede incorporar funcionalidades de IA o no, según la necesidad real.

## 4. Proyectos relacionados

### Título

**Productos llevados a la práctica**

### Nerv

**Producto propio · IA · Open source**

Un entorno local-first que conecta el contexto del producto, las tareas, las decisiones y el repositorio para ayudar a los agentes de IA a construir software con mayor claridad.

### LetyMind

**Startup · Producto · Estrategia · Desarrollo**

Una startup de talento bajo demanda que cofundé y en la que estuve a cargo de producto y tecnología. Lideré y ejecuté la primera versión de la plataforma, además de sus landings, automatizaciones e integraciones.

### CTA

**Ver portafolio**

## 5. CTA final

### Título

**¿Tienes una idea o necesidad que podría convertirse en producto?**

### Texto

Conversemos sobre el problema, el punto en el que se encuentra el producto y el alcance que tendría sentido construir.

### Botón

**Conversemos**

---

# Página de servicio: Acompañamiento de producto

URL: `/servicios/acompanamiento-producto`

## 1. Hero

### Eyebrow

**ACOMPAÑAMIENTO DE PRODUCTO**

### Título

**Acompañamiento continuo para avanzar en las decisiones y la construcción de tu producto.**

### Texto

Trabajo junto a startups, negocios y equipos que necesitan apoyo para definir, priorizar y ejecutar decisiones de producto. Podemos trabajar mediante acompañamiento mensual o una Consultoría para una necesidad delimitada.

### CTA

**Conversemos**

## 2. Qué puedo hacer por ti

### Título

**Decisiones de producto que podemos trabajar**

### Definición de producto

Aterrizar una idea, precisar el problema y conectar las necesidades de los usuarios con los objetivos del negocio.

### Priorización y alcance

Identificar qué funciones son realmente necesarias y organizar una primera versión viable.

### Evaluación de experiencia

Revisar flujos, detectar fricciones y encontrar oportunidades para mejorar la experiencia del producto.

### Prototipado y validación

Convertir decisiones en una propuesta visible que el equipo pueda revisar, probar y utilizar para aprender.

## 3. Modalidades de trabajo

### Título

**El nivel de participación que tu producto necesita**

### Acompañamiento mensual

Trabajo junto al equipo de manera continua para analizar, priorizar y ejecutar los frentes necesarios para que el producto avance.

#### Validación

**USD 500 al mes**  
**USD 450 al mes en modalidad trimestral — USD 1,350 total**

Para concentrar el acompañamiento en una prioridad principal y avanzar sobre un frente acotado.

**Dedicación referencial:** hasta 40 horas al mes.

#### Mejora

**USD 1,000 al mes**  
**USD 900 al mes en modalidad trimestral — USD 2,700 total**

Para una participación más constante que permita profundizar, iterar y construir durante el mes.

**Dedicación referencial:** hasta 80 horas al mes.

### Consultoría

Para resolver una necesidad específica con un alcance y resultado definidos, sin requerir continuidad mensual:

- Definición de producto.
- Auditoría de producto o experiencia.
- Priorización de funcionalidades.
- Prototipado y validación.
- Hoja de ruta de producto.
- Resolución de una decisión específica.

La Consultoría puede incluir análisis, recomendaciones, prototipos u otros entregables delimitados, pero no el desarrollo completo del producto.

## 4. Cómo trabajo

### Título

**Un acompañamiento enfocado en avanzar**

Partimos de la información disponible, identificamos las preguntas que bloquean al equipo y definimos el trabajo necesario para responderlas.

En el acompañamiento mensual no me limito a entregar recomendaciones: analizo, priorizo y ejecuto junto al equipo según la capacidad disponible. En Consultoría, el trabajo se concentra en resolver la necesidad específica acordada.

## 5. Experiencia relacionada

### Título

**Experiencia aplicada a distintos contextos**

### Grupo Romero

**Producto · UX · Prototipado con IA**

Evalué una experiencia digital, identifiqué fricciones y convertí las oportunidades de mejora en un prototipo alineado con producto, negocio y viabilidad técnica.

### LetyMind

**Startup · Producto · Estrategia**

Cofundé LetyMind y lideré producto y tecnología, desde la primera versión de la plataforma hasta sus automatizaciones e integraciones.

### CTA

**Ver proyectos**

## 6. CTA final

### Título

**¿Tu equipo necesita apoyo para avanzar el producto?**

### Texto

Cuéntame el contexto y revisemos si necesitas acompañamiento mensual o una Consultoría.

### Botón

**Conversemos**

---

# Página de servicio: Soluciones web

URL: `/servicios/soluciones-web`

## 1. Hero

### Eyebrow

**SOLUCIONES WEB**

### Título

**Diseño y desarrollo soluciones web para empresas y organizaciones.**

### Texto

Diseño y desarrollo sitios y plataformas que ayudan a empresas y organizaciones a comunicar, vender, gestionar o brindar una mejor experiencia a sus usuarios.

### CTA

**Conversemos**

## 2. Qué puedo hacer por ti

### Título

**¿Qué solución necesitas construir?**

### Landings y sitios institucionales

Sitios para presentar una marca, servicio, campaña o propuesta con claridad y convertir visitas en oportunidades.

### Plataformas educativas

Espacios digitales para organizar contenidos, acompañar el aprendizaje y facilitar la gestión de estudiantes, docentes y equipos.

### Ecommerce

Tiendas online preparadas para presentar productos, gestionar pedidos y conectar la venta con la operación del negocio.

### Directorios y plataformas internas

Soluciones para organizar información, conectar usuarios o digitalizar procesos específicos de una organización.

Cuando el proyecto lo requiere, también puedo integrar formularios, pagos, automatizaciones, herramientas externas y funcionalidades a medida.

## 3. Precios referenciales

### Título

**Soluciones según el alcance de tu proyecto**

### Texto

Cada proyecto se cotiza según sus necesidades, funcionalidades y complejidad. Estos precios sirven como referencia inicial.

### Landing pages

**Desde USD 300**

Ideal para sitios de una sola página, enfocados en captar leads, validar una oferta o presentar servicios con una estructura clara y orientada a conversión.

### Sitio web corporativo

**Desde USD 530**

Ideal para empresas, marcas o profesionales que necesitan presentar mejor su propuesta, servicios y presencia digital de forma clara y profesional.

### Ecommerce

**Desde USD 1,025**

Ideal para tiendas online que necesitan una experiencia de compra clara, funcional y conectada con la operación del negocio.

### Academia virtual

**Desde USD 1,025**

Ideal para programas, cursos o comunidades de aprendizaje que necesitan una plataforma clara, funcional y lista para crecer.

### Directorio web

**Desde USD 735**

Ideal para plataformas que necesitan organizar perfiles, categorías o servicios en una experiencia de consulta clara y fácil de navegar.

### Diseño de interfaces para productos web

**Desde USD 740**

Ideal para productos o plataformas web que necesitan definir mejor sus interfaces, flujos y experiencia antes del desarrollo.

### Nota comercial

Los precios son referenciales y pueden variar según el alcance, las integraciones, la cantidad de contenidos y las funcionalidades requeridas.

## 4. Cómo trabajo

### Título

**Del objetivo a una solución funcional**

### Comprender

Reviso la necesidad, los usuarios, los objetivos y la forma en que funciona actualmente el proyecto.

### Definir

Organizo el alcance, la estructura y las funcionalidades necesarias para construir una primera versión viable.

### Diseñar y desarrollar

Convierto las decisiones en una experiencia clara y una solución web funcional.

### Lanzar y mejorar

Realizo las pruebas necesarias, acompaño la publicación y dejo una base preparada para seguir evolucionando.

## 5. Proyectos relacionados

### Título

**Soluciones llevadas a la práctica**

### FIM+

**Plataforma educativa · Estrategia · Implementación**

Una solución digital para articular la experiencia de aprendizaje, la operación académica, la comunicación y las automatizaciones.

### Nutri H

**Ecommerce · Desarrollo web · Operación**

Una tienda online conectada con las necesidades comerciales y operativas del negocio.

### NeoDoctor

**Directorio · Experiencia · Desarrollo web**

Una plataforma para organizar servicios y especialistas y facilitar que los usuarios encuentren la atención que necesitan.

### CTA

**Ver portafolio**

## 6. CTA final

### Título

**¿Necesitas construir o mejorar una solución web?**

### Texto

Cuéntame qué necesita tu proyecto y revisemos el alcance adecuado para llevarlo a la práctica.

### Botón

**Conversemos**

---

# Página de servicio: Formación

URL: `/servicios/formacion`

## 1. Hero

### Eyebrow

**FORMACIÓN**

### Título

**Talleres y programas de producto, emprendimiento e IA para organizaciones.**

### Texto

Diseño y facilito clases, talleres, mentorías, charlas y programas para instituciones y organizaciones.

### CTA

**Conversemos**

## 2. Qué puedo hacer por ti

### Título

**Formatos para diferentes objetivos y audiencias**

### Clases y talleres

Sesiones prácticas para desarrollar conceptos, aplicar herramientas y avanzar sobre un reto concreto.

### Mentorías

Acompañamiento a emprendedores y equipos para revisar sus decisiones, resolver bloqueos y fortalecer sus proyectos.

### Presentaciones y charlas

Contenido diseñado para introducir ideas, compartir aprendizajes o abrir una conversación con una audiencia.

### Programas de formación

Diseño y facilitación de experiencias compuestas por varias sesiones, actividades y momentos de acompañamiento.

Los contenidos pueden abordar producto, emprendimiento, tecnología, prototipado e IA aplicada a la creación de productos.

## 3. Cómo trabajo

### Título

**Contenido conectado con la experiencia de los participantes**

Parto del objetivo del programa, el perfil de la audiencia y el tiempo disponible. A partir de ello, organizo los contenidos, ejemplos y actividades para que cada sesión permita comprender, aplicar y avanzar.

La experiencia puede adaptarse a una sesión puntual o formar parte de un programa más amplio.

## 4. Experiencia relacionada

### Título

**Experiencia en formación y ecosistema**

He participado como profesor, mentor, tallerista, ponente y jurado en programas de emprendimiento, producto y tecnología.

### Organizaciones

**SENATI · NEXUM PUCP · COFIDE · Wichay**

### CTA

**Ver trayectoria**

## 5. CTA final

### Título

**¿Estás diseñando un programa, taller o presentación?**

### Texto

Cuéntame el objetivo, la audiencia y el formato que tienes en mente para diseñar una experiencia adecuada.

### Botón

**Conversemos**

---

# Página: Proyectos

URL: `/proyectos`

## 1. Hero

### Eyebrow

**PROYECTOS**

### Título

**Proyectos de producto y soluciones web**

### Texto

Explora proyectos en los que he participado desde la estrategia, el diseño y la construcción, organizados según el tipo de trabajo que quieras conocer.

## 2. Dos experiencias de proyectos

### Título

**¿Qué tipo de proyectos quieres explorar?**

### AI Product Builder

Casos que muestran dos formas complementarias de trabajar como AI Product Builder: productos construidos con IA y experiencia de producto aplicada a problemas, recorridos, decisiones y ejecución.

#### Construidos con IA

Productos construidos con flujos de trabajo asistidos por IA y agentes de codificación.

**Incluye:** Nerv · Nutri H — Inventario

#### Experiencia de producto

Trabajo de definición, mejora, estrategia, recorridos, ejecución y construcción de productos.

**Incluye:** LetyMind · FIM+ · Grupo Romero · NeoDoctor

**CTA:** Ver proyectos  
**URL:** `/proyectos/ai-product-builder`

### Soluciones web

Landings, plataformas educativas, ecommerce, directorios y sitios institucionales construidos para responder a necesidades concretas de empresas y organizaciones.

**Incluye:** Plataformas educativas · Ecommerce · Landings · Directorios · Sitios institucionales  
**Casos V1:** FIM+ · Nutri H — Ecommerce · NeoDoctor · Tachyon
**CTA:** Ver proyectos  
**URL:** `/proyectos/soluciones-web`

Un mismo proyecto puede aparecer en más de un recorrido relevante cuando la evidencia lo justifica, sin duplicar su caso canónico. FIM+ aparece en ambos recorridos. NeoDoctor aparece en AI Product Builder por su experiencia de producto y en Soluciones web por su implementación web.

## Individual project cases

URL: `/proyectos/[slug]`

### Editorial readiness

The eight V1 cases below are **READY** for implementation. They are Spanish-only source content for F5; English entries are not authorized until F8. Cases may be rendered text-first. Media is optional and must not block publication.

FIM+ is one project identity used in both portfolio categories. Nutri H — Ecommerce and Nutri H — Inventario are separate project identities.

### Base structure

```text
Hero y ficha del proyecto
→ Contexto y reto
→ Mi aporte
→ Construcción y decisiones
→ Resultado
→ Evidencia y enlaces
→ Servicio relacionado
→ CTA
```

### Project cases

#### Nerv

- **projectId:** `nerv`
- **Nombre visible:** Nerv
- **Portafolio:** AI Product Builder · Construidos con IA
- **Tipo:** Producto propio
- **Metadatos:** Producto propio · IA · Open source
- **Servicio relacionado:** Construcción de productos
- **Enlace externo:** `https://github.com/edhutech/nerv`

##### Título

**Un entorno de trabajo para construir software con agentes de IA**

##### Introducción

Nerv es un Agent Work Harness local-first para desarrolladores que construyen software con agentes de codificación.

##### Contexto y reto

El trabajo con agentes de codificación puede perder la intención aprobada, la evidencia de validación y los límites de revisión entre sesiones. Nerv mantiene ese contexto operativo pequeño y durable para que el trabajo siga siendo recuperable y revisable, sin convertirse en un archivo de prompts ni en un sistema de procesos pesado.

##### Mi aporte y decisiones

Construí Nerv como un flujo gobernado alrededor del trabajo realizado por agentes compatibles. Nerv no lanza ni controla agentes de codificación; organiza el contexto, las tareas, las decisiones, la evidencia y el repositorio que hacen falta para trabajar con mayor claridad.

##### Estado actual

Nerv es open source, está en alpha pública y se publica como una CLI utilizable. Es compatible con flujos de trabajo que usan OpenCode, Codex, Cursor y Claude Code.

##### CTA

**Conversemos sobre tu proyecto.**

#### Grupo Romero

- **projectId:** `grupo-romero`
- **Nombre visible:** Grupo Romero
- **Portafolio:** AI Product Builder · Experiencia de producto
- **Metadatos:** Producto · UX · Prototipado con IA
- **Servicio relacionado:** Acompañamiento de producto
- **Fuente de evidencia:** `https://edhutech.com/portafolio/becas-grupo-romero/`

##### Título

**Mejora de producto a partir de la experiencia digital**

##### Introducción

Evalué una experiencia digital del Grupo Romero para identificar fricciones y oportunidades de mejora de producto.

##### Contexto y reto

El reto consistía en entender dónde la experiencia podía mejorar y convertir los hallazgos en oportunidades concretas de producto.

##### Mi aporte y decisiones

Trabajé en la mejora del producto a partir del análisis de la experiencia digital. Identifiqué fricciones de usabilidad y producto, y traduje esas oportunidades en un prototipo. La auditoría, la investigación, la validación y el prototipo fueron métodos dentro de un trabajo de mejora que consideró la viabilidad del producto, del negocio y de la implementación técnica.

##### CTA

**Conversemos sobre tu producto.**

#### LetyMind

- **projectId:** `letymind`
- **Nombre visible:** LetyMind
- **Portafolio:** AI Product Builder · Experiencia de producto
- **Metadatos:** Startup · Producto · Estrategia · Desarrollo
- **Servicios relacionados:** Construcción de productos · Acompañamiento de producto
- **Fuentes de evidencia:** `https://edhutech.com/portafolio/letymind/` · `https://edhutech.com/portafolio/letymind-website-cotizador-b2b/`

##### Título

**Construcción y evolución de una startup digital**

##### Introducción

Cofundé LetyMind y lideré producto y tecnología durante la construcción y evolución de la startup.

##### Contexto y reto

El trabajo comprendió convertir una oportunidad de negocio en una experiencia y una plataforma funcionales, y extender esa base a los distintos puntos de contacto del producto y la operación comercial.

##### Mi aporte y decisiones

Construí la primera versión de la plataforma y también desarrollé o lideré el trabajo alrededor de sus landings, automatizaciones, integraciones y experiencias comerciales y de producto. La experiencia B2B de cotización forma parte de este recorrido como un componente concreto, no como la totalidad del caso.

##### Evidencia adicional

LetyMind fue reconocida en Startup Perú 10G y recibió el reconocimiento Plataforma TaaS del Año – Perú 2024. Estos reconocimientos se presentan como evidencia del recorrido de la startup, no como afirmaciones de desempeño del producto.

##### CTA

**Conversemos sobre tu producto.**

#### FIM+

- **projectId:** `fim-plus`
- **Nombre visible:** FIM+
- **Portafolios:** AI Product Builder · Experiencia de producto · Soluciones web
- **Metadatos:** Plataforma educativa · Estrategia · Implementación
- **Servicio relacionado:** Soluciones web
- **Fuente de evidencia:** `https://edhutech.com/portafolio/fim/`

##### Título

**Producto educativo para conectar aprendizaje, operación y comunicación**

##### Introducción

FIM+ es una solución digital y educativa que conecta la experiencia de aprendizaje, los procesos comerciales, el onboarding, los recorridos de usuario, los recorridos operativos, los puntos de interacción de la plataforma, la comunicación y las automatizaciones.

##### Mi aporte y decisiones

El caso reúne trabajo de definición y decisiones de producto, diseño de recorridos de usuario y puntos de interacción, implementación web y automatizaciones. FIM+ no se presenta únicamente como una implementación de LMS: el trabajo considera cómo se conectan la experiencia, los procesos y la operación en una misma solución, sin separar FIM+ en dos productos distintos.

##### CTA

**Conversemos sobre tu solución.**

#### Nutri H — Ecommerce

- **projectId:** `nutri-h-ecommerce`
- **Nombre visible:** Nutri H — Ecommerce
- **Portafolio:** Soluciones web
- **Metadatos:** Ecommerce · Desarrollo web · Operación
- **Servicio relacionado:** Soluciones web
- **Enlace externo:** `https://nutrih.pe/`
- **Fuente de evidencia:** `https://edhutech.com/portafolio/nutrih/`

##### Título

**Creación de un ecommerce desde cero**

##### Introducción

Una tienda online conectada con las necesidades comerciales y operativas del negocio.

##### Mi aporte y decisiones

Creé el ecommerce desde cero y estuve a cargo de su diseño y desarrollo web. El proyecto forma parte de la presencia digital comercial de Nutri H.

##### Estado actual

El ecommerce está terminado, desplegado, publicado y operativo en `https://nutrih.pe/`.

##### CTA

**Conversemos sobre tu solución web.**

#### Nutri H — Inventario

- **projectId:** `nutri-h-inventory`
- **Nombre visible:** Nutri H — Inventario
- **Portafolio:** AI Product Builder · Construidos con IA
- **Tipo:** Producto interno privado
- **Metadatos:** Producto · Desarrollo full-stack · IA
- **Rol:** AI Product Builder
- **Servicio relacionado:** Construcción de productos

##### Título

**Un sistema interno para controlar y rastrear el inventario**

##### Introducción

Nutri H necesitaba mejorar el control y la trazabilidad de su inventario físico.

##### Contexto y reto

El sistema debía permitir saber qué entra, qué sale, quién registró cada movimiento y cuál es el stock final. El MVP comenzó alrededor del almacén de Lima y el modelo de datos se diseñó para soportar futuros almacenes.

##### Mi aporte y decisiones

Construí el producto desde cero como una aplicación web privada para uso interno. El producto permite gestionar productos, registrar entradas y salidas, consultar el stock por almacén, visualizar productos con bajo stock y próximos a vencer, revisar el Kardex o historial de movimientos y consultar un dashboard básico.

##### Tecnología

Next.js · TypeScript · PostgreSQL · Prisma

##### Estado actual

El producto está desarrollado y terminado como producto interno funcional inicial. La IA y OpenCode formaron parte del proceso de desarrollo; el producto no se describe como un sistema con funcionalidades de IA.

##### CTA

**Conversemos sobre tu producto.**

#### NeoDoctor

- **projectId:** `neodoctor`
- **Nombre visible:** NeoDoctor
- **Portafolio:** AI Product Builder · Experiencia de producto · Soluciones web
- **Metadatos:** Directorio · Experiencia · Desarrollo web
- **Servicio relacionado:** Soluciones web
- **Enlace externo:** `https://neodoctor.pe/`

##### Título

**Construcción de una primera versión funcional para servicios de salud**

##### Introducción

NeoDoctor es un producto digital de salud: una plataforma para organizar servicios y especialistas y facilitar que los usuarios encuentren la atención que necesitan.

##### Mi aporte y decisiones

Construí el producto por mi cuenta y estuve a cargo de su construcción inicial completa.

##### Estado actual

Es una primera versión funcional de producto, desplegada y publicada en `https://neodoctor.pe/`.

##### CTA

**Conversemos sobre tu solución web.**

#### Tachyon

- **projectId:** `tachyon`
- **Nombre visible:** Tachyon
- **Portafolio:** Soluciones web
- **Metadatos:** Startup · Diseño web · WordPress
- **Servicio relacionado:** Soluciones web
- **Enlace externo:** `https://tachyonperu.com/`
- **Fuente de evidencia:** `https://edhutech.com/portafolio/tachyon-landing-page/`

##### Título

**Creación de su página web desde cero**

##### Contexto

Tachyon necesitaba construir su presencia web desde cero y contar con un sitio propio para presentar la empresa y su propuesta.

##### Mi aporte

Diseñé y construí la página web de Tachyon en WordPress, encargándome del diseño web y de la implementación del sitio.

##### Resultado

El proyecto dio como resultado la página web corporativa de Tachyon, actualmente publicada y operativa.

##### CTA

**Conversemos sobre tu solución web.**

### Shared case rules

- Do not invent metrics, collaborators, adoption, or impact.
- Distinguish whether Edhú led, built, collaborated, or advised.
- AI usage is described only when concrete and does not imply AI functionality in the resulting product.
- Use **Ver proyecto** as the visible card CTA with a project-specific accessible name.
- Use only the external links explicitly approved above.
- Do not fabricate screenshots or use decorative geometry as project evidence.
- Keep unsupported sections omitted rather than filling them with generic copy.

---

# Página: Contacto

URL: `/contacto`

## 1. Hero

### Título

**Conversemos sobre tu proyecto.**

### Texto

Cuéntame qué necesitas construir, mejorar o diseñar y revisaré la forma adecuada de trabajar juntos.

## 2. Formulario

- **Nombre**
- **Correo**
- **¿En qué necesitas ayuda?**
  - Construcción de productos.
  - Acompañamiento de producto.
  - Soluciones web.
  - Formación.
- **Cuéntame brevemente sobre tu proyecto**
  - Campo opcional.

### Botón

**Enviar consulta**

## 3. Mensaje posterior al envío

**Gracias por escribirme.**

He recibido tu consulta y me pondré en contacto contigo pronto.

## 4. Alternativa directa

**¿Prefieres una conversación más directa?**

**Escríbeme por WhatsApp**

All **Conversemos** CTAs route here. WhatsApp remains secondary.

---

# Página: Sobre mí

URL: `/sobre-mi`

## 1. Hero

### Eyebrow

**TRAYECTORIA**

### Título

**Producto, tecnología y negocio en un mismo recorrido.**

### Texto

He creado productos propios y participado en startups y soluciones para organizaciones, desde la comprensión del problema hasta el prototipado, desarrollo y mejora del producto.

Hoy utilizo IA durante este proceso para ampliar mi capacidad de explorar, decidir y construir.

## 2. Experiencia construyendo productos

### Título

**De las ideas a productos funcionales**

### Texto

Mi experiencia se ha desarrollado entre producto y construcción. He trabajado en productos propios, startups y soluciones para organizaciones, conectando las necesidades de las personas con las posibilidades de la tecnología y los objetivos del negocio.

**Nerv · LetyMind · Grupo Romero · FIM+**

### CTA

**Ver proyectos**

## 3. Formación y ecosistema

### Título

**Compartir y acompañar también es parte de mi práctica**

### Texto

Participo en programas y comunidades donde comparto aprendizajes y acompaño a personas y equipos a llevar sus ideas a la práctica.

### Profesor y facilitador

Diseño y facilito experiencias de aprendizaje sobre producto, emprendimiento, tecnología e IA aplicada a la creación.

### Mentor

Acompaño a equipos en la comprensión del problema, la definición del producto, la validación y la toma de decisiones.

### Ponente y tallerista

Comparto experiencias y aprendizajes sobre construcción de productos, tecnología, IA y automatización desde una perspectiva práctica.

### Jurado

Evalúo propuestas considerando el problema, la solución, las métricas, la viabilidad y la capacidad de ejecución del equipo.

Approved relationship labels:

**PROFESOR · FACILITADOR · MENTOR · PONENTE · TALLERISTA · JURADO**

Organizations may include **SENATI, NEXUM PUCP, Wichay UC, COFIDE, Hult Prize, Perú Business Fest, CONECTA+, CIIDEII UNMSM y AI PlayGrounds** when evidence is available.

## 4. Hitos del recorrido

### Título

**Hitos que han marcado el recorrido**

- Startup Perú 10G con LetyMind.
- Microsoft for Startups.
- Aspire Leaders Program.
- Primer peruano reconocido como Bricks Builder Expert.
- Plataforma TaaS del Año – Perú 2024, reconocimiento obtenido por LetyMind.

## 5. CTA final

### Título

**¿Quieres conocer mejor mi trabajo?**

### Texto

Explora los productos y soluciones en los que he participado o conversemos sobre una oportunidad para construir juntos.

### Acciones

- **Explorar proyectos**
- **Conversemos**

---

# 6. Blog — editorial definition

URL: `/blog`  
Article URL: `/blog/[slug]`

The Blog is part of V1. Its routes and approved content remain active, but it is excluded from primary navigation.

## Purpose

The Blog should strengthen Edhutech's authority through useful, experience-based content around:

- product building;
- AI-assisted product development;
- product strategy and execution;
- UX and prototyping;
- technical/product decisions;
- coding agents and modern product-building workflows;
- practical lessons from real projects;
- entrepreneurship and technology when directly connected to Edhutech's positioning.

It is not a generic news section and should not become an SEO-content factory.

## Blog index

Required structure:

```text
Header
→ Editorial hero
→ Article list
→ Optional featured article
→ CTA / related exploration
→ Footer
```

Final Spanish H1, introduction, empty-state copy, and SEO title/description are **pending editorial approval**. Agents must not invent them as final copy.

## Article page

Required structure:

```text
Article header
→ title
→ description/deck
→ publication metadata
→ optional cover
→ article body
→ references/links when relevant
→ related articles when useful
→ contextual CTA
```

## Article editorial rules

- Prefer firsthand analysis, documented learning, or clearly sourced synthesis.
- Avoid publishing unsupported claims.
- Distinguish opinion, experience, and external evidence.
- Avoid keyword stuffing.
- Do not force a commercial CTA into every paragraph.
- Article titles should describe the actual question, lesson, or topic.
- Technical articles may contain code, but the Blog is not limited to developer content.
- AI-related content must remain consistent with the brand: AI is a building capability, not the explanation for every product.

## Initial launch requirement

The Blog system is part of V1. It remains available through its active routes and contextual links when appropriate. At least one approved publishable article must exist before it is presented as published editorial content.

---

# 7. Editorial tone

- Direct, professional, and approachable.
- Mainly first person where the content represents Edhú's practice.
- Focused on problems, products, decisions, and outcomes.
- Avoid unnecessary adjectives and exaggerated claims.
- AI appears as part of current practice, not as the explanation for the entire professional history.
- Blog writing may be more analytical than service copy while preserving the same voice.

---

# 8. Accessibility and copy rules

- Visible link/button text must make the action understandable.
- Icons next to text are decorative unless they add distinct meaning.
- `alt` describes image information/function; it is not hidden marketing copy.
- Decorative images use `alt=""`.
- If an image is the only link content, its accessible text must communicate the destination/action.
- Do not use `meta keywords`.
- Do not create fake FAQ sections only for SEO.
- Do not fabricate project metrics.
- Do not rewrite approved Spanish copy during implementation.
