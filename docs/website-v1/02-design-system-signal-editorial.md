# Edhutech — Design System Signal Editorial

> Versión 1.3 · 21 de agosto de 2026  
> Estado: sistema visual aprobado para Edhutech V1 y referencia de herencia para sus productos open source.

## 1. Propósito

Signal Editorial es el sistema visual raíz de **Edhutech**. Combina una composición editorial clara con señales gráficas de origen técnico para comunicar **producto, tecnología y negocio**, en ese orden.

El sistema debe sentirse:

- Editorial, no corporativo genérico.
- Tecnológico, sin recurrir a clichés de IA o programación.
- Estructurado, pero no rígido.
- Profesional, con energía y personalidad.
- Modular, para permitir que los productos open source hereden una misma familia visual.

La tecnología se comunica mediante la forma, la retícula, la geometría y el comportamiento de los componentes; no mediante terminales falsas, chips, cerebros, código decorativo ni adornos *developer*.

## 2. Principios del sistema

### 2.1 Señal antes que decoración

El coral, los nodos, las líneas y los recortes indican jerarquía, relación o acción. No se añaden únicamente para llenar espacio.

### 2.2 Tema global y contraste editorial

Edhutech utiliza un **tema global seleccionable** y, de manera independiente, contraste editorial dentro de cada página.

- **Tema predeterminado:** Light.
- **Tema alternativo:** Dark, seleccionable por la persona y persistente entre navegaciones.
- El tema no depende automáticamente de `prefers-color-scheme` en la primera visita: la presentación inicial oficial de la marca es Light.
- Dentro de ambos temas pueden existir secciones de contraste mediante un tono **inverse**.

La proporción aproximada **60–65 % claro / 35–40 % oscuro** se conserva como referencia compositiva para la expresión Light de la marca, no como una obligación rígida ni como sustituto del selector global.

### 2.3 Modularidad editorial

La información se organiza en bloques claros, con una retícula visible de forma sutil, mucho espacio y jerarquías tipográficas marcadas.

### 2.4 Un sistema, distintas intensidades

Edhutech utiliza la expresión más editorial. Los productos open source pueden aumentar la densidad técnica sin abandonar las tipografías, la geometría, el espaciado ni el comportamiento compartido.

## 3. Identidad de marca

### 3.1 Nombre

- Escritura oficial: **Edhutech**.
- Mayúscula únicamente en la `E`.
- No usar `EdhuTech`, `EDHUTECH` como nombre corriente ni separar visualmente `Edhu` de `tech`.
- La firma verbal es: **Producto, tecnología y negocio**.

### 3.2 Logo aprobado

El logo está compuesto por:

- **Isotipo:** dos esquinas opuestas que forman un marco abierto.
- **Esquina superior derecha:** coral `#F04F3D`.
- **Esquina inferior izquierda:** azul-negro `#0D1020` en fondos claros; blanco frío `#F6F4FA` en fondos oscuros.
- **Wordmark:** `Edhutech` en **Oxanium SemiBold 600**.

El símbolo expresa construcción, enfoque, apertura y modularidad. Su lectura principal es “enmarcar y construir algo”.

### 3.3 Composiciones

1. **Principal horizontal:** isotipo a la izquierda + wordmark.
2. **Isotipo:** para favicon, avatar, sello y espacios compactos.
3. **Monocromática:** una sola tinta cuando la reproducción no permita el coral.
4. **Invertida:** coral + blanco frío sobre fondo azul-negro.

### 3.4 Área de seguridad y tamaño mínimo

Tokens operativos v1:

- Área libre mínima: `0.5×` la altura del isotipo en cada lado.
- Altura mínima del lockup digital: `28 px`.
- Tamaño mínimo del isotipo digital: `24 × 24 px`.
- Por debajo de `28 px`, usar solo el isotipo y comprobar manualmente su nitidez.

### 3.5 Usos incorrectos

- No alterar la geometría, proporción o separación de las dos esquinas.
- No rotar, inclinar, estirar ni encerrar el isotipo.
- No cambiar la posición de los colores.
- No usar otra tipografía en el wordmark.
- No destacar `tech` con otro color o peso.
- No añadir `_`, sombras, degradados, brillos o efectos 3D al logo.
- No reconstruir el isotipo con el *corner line work* de una composición.

## 4. Color

### 4.1 Paleta principal

| Token | Hex | Rol |
|---|---:|---|
| `signal-coral` | `#F04F3D` | Identidad, acción, selección y señal activa |
| `ink-950` | `#0D1020` | Fondo dark, texto principal y estructura |
| `lavender-400` | `#B7B3C7` | Líneas, bordes y elementos secundarios |
| `lavender-100` | `#EBE6EF` | Superficies suaves, divisores y bloques |
| `paper-50` | `#F6F4FA` | Fondo light y texto principal en dark |

### 4.2 Roles semánticos

| Rol | Light | Dark |
|---|---|---|
| Fondo principal | `#F6F4FA` | `#0D1020` |
| Texto principal | `#0D1020` | `#F6F4FA` |
| Texto secundario | `#0D1020` al 72 % | `#F6F4FA` al 72 % |
| Bordes | `#B7B3C7` al 65 % | `#B7B3C7` al 42 % |
| Superficie secundaria | `#EBE6EF` | `#F6F4FA` al 6 % |
| Acción principal | `#F04F3D` | `#F04F3D` |
| Foco visible | `#F04F3D` + separación de 2 px | `#F04F3D` + separación de 2 px |

### 4.3 Tema y tono de sección

El sistema distingue dos conceptos:

- **Theme:** preferencia global de la experiencia: `light` o `dark`.
- **Tone:** expresión local de una sección: `default` o `inverse`.

Comportamiento esperado:

| Theme | Tone `default` | Tone `inverse` |
|---|---|---|
| Light | Fondo claro / texto oscuro | Fondo oscuro / texto claro |
| Dark | Fondo oscuro / texto claro | Fondo claro / texto oscuro |

Los componentes no tendrán versiones independientes para Light y Dark. El mismo componente debe responder a tokens semánticos del contexto.

### 4.4 Regla de uso del coral

El coral identifica la marca, pero no domina la superficie. Debe concentrarse en:

- CTA principal.
- Enlaces y estados activos.
- Nodos y remates.
- Segmentos del *corner line work*.
- Partes protagonistas de imágenes o módulos 3D.
- Esquina superior del isotipo.

Como orientación, el coral no debería superar aproximadamente el **10–15 %** de una composición completa.

### 4.5 Contraste

- `#0D1020` sobre `#F04F3D`: contraste aproximado **5.3:1**; combinación recomendada para botones y texto normal.
- `#F6F4FA` sobre `#F04F3D`: contraste aproximado **3.27:1**; no usar para texto normal.
- Blanco frío sobre coral se admite solo en texto grande que cumpla AA o en elementos no textuales.
- No depender únicamente del coral para comunicar error, éxito, selección o estado.

## 5. Tipografía

Todas las familias son oficiales y están disponibles en Google Fonts.

| Rol | Familia | Pesos recomendados |
|---|---|---|
| Wordmark | Oxanium | 600 |
| Titulares | Space Grotesk | 500, 600, 700 |
| Texto, navegación e interfaz | Inter | 400, 500, 600 |
| Código, etiquetas y metadatos | IBM Plex Mono | 500, 600 |

### 5.1 Reglas

- **Oxanium** se reserva para el wordmark. No debe convertirse en la tipografía dominante de la web.
- **Space Grotesk** crea la voz editorial de titulares y cifras protagonistas.
- **Inter** sostiene la lectura prolongada y los controles de interfaz.
- **IBM Plex Mono** aparece en etiquetas breves, categorías, fechas, comandos y metadatos; no en párrafos.
- Evitar párrafos completamente en mayúsculas.
- Las etiquetas en mayúsculas deben ser cortas y usar tracking amplio.

### 5.2 Escala tipográfica web

Tokens operativos v1, expresados con tamaños fluidos:

| Token | Familia / peso | Tamaño | Interlineado |
|---|---|---:|---:|
| `display-xl` | Space Grotesk 600 | `clamp(3rem, 7vw, 6.5rem)` | 0.94 |
| `display-lg` | Space Grotesk 600 | `clamp(2.5rem, 5vw, 4.75rem)` | 0.98 |
| `heading-1` | Space Grotesk 600 | `clamp(2.25rem, 4vw, 3.75rem)` | 1.02 |
| `heading-2` | Space Grotesk 600 | `clamp(1.75rem, 3vw, 2.75rem)` | 1.08 |
| `heading-3` | Space Grotesk 600 | `1.5rem` | 1.16 |
| `body-lg` | Inter 400 | `1.125rem` | 1.65 |
| `body-md` | Inter 400 | `1rem` | 1.6 |
| `body-sm` | Inter 400 | `0.875rem` | 1.55 |
| `label` | IBM Plex Mono 600 | `0.75rem` | 1.3 |

Medida de lectura recomendada: **55–72 caracteres** por línea.

## 6. Retícula y espaciado

### 6.1 Base

- Unidad mínima: `4 px`.
- Ritmo principal: múltiplos de `8 px`.
- Escala: `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128`.

### 6.2 Contenedores

| Vista | Margen lateral | Columnas | Gutter |
|---|---:|---:|---:|
| Móvil `< 640 px` | 20 px | 4 | 16 px |
| Tablet `640–1023 px` | 32 px | 8 | 20 px |
| Desktop `≥ 1024 px` | 48–64 px | 12 | 24 px |

- Ancho máximo recomendado del contenido: `1280 px`.
- Secciones principales: `80–128 px` de padding vertical en desktop y `56–80 px` en móvil.
- La asimetría es válida cuando mantiene alineaciones claras y no compromete la lectura.

## 7. Geometría

### 7.1 Forma base

La geometría combina rectángulos editoriales con esquinas parcialmente abiertas o recortadas. El recorte debe reforzar la dirección y no convertir cada componente en una figura distinta.

### 7.2 Radios y recortes

- Botones y controles: esquinas rectas o radio máximo de `2 px`.
- Contenedores editoriales: `0–4 px`.
- Módulos protagonistas: se permite un recorte angular de una esquina.
- No usar tarjetas redondeadas tipo *pill* como patrón dominante.
- No mezclar radios suaves con recortes angulares dentro del mismo componente.

### 7.3 Bordes

- Borde estándar: `1 px`.
- Borde de énfasis: `2 px` solo en selección, foco o señal activa.
- Evitar sombras difusas pesadas. La separación se construye con contraste, líneas y espacio.

## 8. Corner line work

El *corner line work* es el principal recurso gráfico distintivo de Signal Editorial. Funciona como infraestructura visual que guía la composición.

### 8.1 Anatomía

- Línea fina de `1 px`.
- Giros de 90° o segmentos diagonales breves cuando responden a un recorte.
- Uno o dos cambios de dirección por recorrido.
- Nodo terminal cuadrado o circular de `4–6 px`.
- Coral únicamente en un tramo, nodo o remate.
- El resto se construye con `lavender-400` y transparencias.

### 8.2 Usos permitidos

- Enmarcar parcialmente el hero, una imagen o un proyecto destacado.
- Conectar un título con un objeto 3D, captura o bloque de contenido.
- Señalar el inicio o cierre de una sección.
- Crear continuidad entre una zona light y una dark.
- Guiar la mirada hacia una acción o dato protagonista.

### 8.3 Límites

- No rodear todas las tarjetas.
- No cruzar texto ni controles interactivos.
- No usar más de dos recorridos protagonistas en una misma vista.
- No convertirlo en un circuito, HUD o patrón de fondo repetitivo.
- En móvil, reducir segmentos y conservar únicamente el giro o nodo esencial.
- No derivar versiones nuevas del logo a partir de estas líneas.

## 9. Imagen y dirección 3D

### 9.1 Lenguaje visual

- Objetos modulares, ensamblados o arquitectónicos.
- Superficies claras y materiales mate o translúcidos.
- Un módulo coral como señal de acción o pieza protagonista.
- Perspectiva isométrica o frontal controlada.
- Fondos limpios con sombras suaves y profundidad real.

### 9.2 Evitar

- Robots, cerebros, chispas o símbolos genéricos de IA.
- Escenarios cyberpunk, neón o estética gamer.
- Brillos excesivos, metal cromado o degradados multicolor.
- Imágenes 3D sin relación con el contenido.
- Usar coral como baño completo de color.

### 9.3 Capturas de producto

- Mostrar interfaces reales o prototipos verosímiles.
- Enmarcar parcialmente con geometría del sistema.
- Mantener legible la información relevante.
- No colocar capturas inclinadas si impiden entender el producto.

## 10. Iconografía

- Estilo lineal, geométrico y sobrio.
- Grosor óptico consistente entre `1.5–2 px`.
- Terminaciones rectas o ligeramente redondeadas, nunca caricaturescas.
- Tamaños base: `16, 20, 24 px`.
- Usar una librería coherente antes de dibujar iconos personalizados.
- Los iconos acompañan etiquetas en acciones importantes; no sustituyen textos ambiguos.

## 11. Componentes base

### 11.1 Botón primario

- Fondo coral `#F04F3D`.
- Texto `#0D1020`, Inter 600.
- Altura mínima `48 px` en desktop y móvil.
- Padding horizontal `20–24 px`.
- Puede incluir flecha a la derecha.
- Hover: oscurecimiento controlado, desplazamiento de flecha o aparición de una línea de señal.
- Foco: anillo visible de `2 px`, separado `2 px` del componente.

### 11.2 Botón secundario

- Fondo transparente.
- Borde `1 px` en color de texto.
- Texto e icono en el color principal de la sección.
- Hover: superficie secundaria sutil; no convertirlo en un segundo botón coral.

### 11.3 Enlaces

- Texto con color de la sección o coral cuando sea una acción destacada.
- Estado hover mediante subrayado, línea o desplazamiento breve de flecha.
- No depender solo de un cambio de color.

### 11.4 Tarjetas

- Usarlas solo cuando agrupen información autónoma.
- Fondo integrado a la sección o superficie secundaria suave.
- Borde fino; sombra opcional mínima.
- Jerarquía: etiqueta → título → descripción → acción.
- No aplicar *corner line work* completo a cada tarjeta.

### 11.5 Etiquetas y metadatos

- IBM Plex Mono 500/600.
- Mayúsculas opcionales.
- Tracking entre `0.06em–0.12em`.
- Coral para una palabra, barra o marcador; no para toda una línea larga.

### 11.6 Navegación

- Header limpio y compacto.
- Sin numeración decorativa, indicadores de compilación ni estado técnico.
- Estado activo claro mediante línea, peso o señal coral.
- CTA **Conversemos** conserva la prioridad de acción.
- El Header incorpora **Language Switcher ES/EN** y **Theme Toggle Light/Dark** como controles utilitarios de jerarquía secundaria.
- Los controles de idioma y tema deben ser comprensibles por icono y/o texto accesible, tener estados de foco visibles y no competir visualmente con el CTA principal.

### 11.7 Proyectos destacados

- Pueden usar composición light o dark.
- Deben incluir categoría, nombre, explicación breve y acción.
- La interfaz, objeto 3D o visual del proyecto debe ser protagonista.
- Nerv y futuros productos heredan el sistema, pero pueden adoptar un acento propio.

## 12. Movimiento

El movimiento debe reforzar recorrido, ensamblaje y señal.

- Duración breve: `160–240 ms` para interfaz.
- Entrada de secciones: `320–480 ms`, con desplazamiento corto y opacidad.
- Curva recomendada: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Las líneas pueden dibujarse por segmentos y los nodos aparecer al final.
- Los objetos 3D pueden tener un desplazamiento leve, no una rotación permanente.
- Respetar `prefers-reduced-motion` y eliminar recorridos no esenciales.
- No usar animaciones infinitas como fondo principal.

## 13. Responsive

- Mantener la jerarquía, no replicar literalmente la composición desktop.
- El hero pasa a una sola columna; el visual puede ubicarse debajo del mensaje.
- Reducir o eliminar líneas secundarias antes de reducir el contenido.
- Evitar recortes que oculten partes importantes de imágenes o capturas.
- Mantener áreas táctiles mínimas de `44 × 44 px`.
- Los botones principales pueden ocupar todo el ancho en móvil cuando mejoren la claridad.
- El logo horizontal puede sustituirse por el isotipo solo en espacios realmente limitados.

## 14. Accesibilidad

- Objetivo mínimo: WCAG 2.2 AA.
- Contraste mínimo: `4.5:1` para texto normal y `3:1` para texto grande y componentes gráficos esenciales.
- Foco siempre visible y no cubierto por otros elementos.
- Orden de lectura y navegación por teclado coherentes con la composición visual.
- Encabezados con jerarquía semántica real.
- Texto alternativo descriptivo para imágenes informativas; vacío para decoración.
- No usar color, posición o movimiento como única señal.
- Respetar reducción de movimiento y preferencias de contraste del sistema cuando sea viable.

## 15. Expresión temática recomendada

La Home y las páginas interiores deben preservar una narrativa visual basada en contraste, sin convertir Light y Dark en dos diseños distintos.

En **Light Theme**, la expresión principal de Edhutech favorece superficies claras para lectura y puede introducir bloques `inverse` oscuros en momentos protagonistas, técnicos o de cierre. Como orientación, la composición puede mantenerse cercana a **60–65 % claro y 35–40 % oscuro**.

En **Dark Theme**, la lógica se invierte: la superficie predominante pasa a ser oscura y los bloques `inverse` claros se utilizan para descanso, lectura o contraste. No es obligatorio conservar la misma proporción numérica si perjudica la composición.

Reglas:

- El tema global no modifica la jerarquía del contenido.
- Una sección `inverse` debe responder a una razón narrativa, no a decoración.
- El Hero puede ser `default` o `inverse` según la composición final, siempre que mantenga la identidad y la legibilidad.
- El CTA final puede usar contraste fuerte, pero debe conservar coherencia con el tema activo.
- El cambio de tema no debe alterar dimensiones, orden de lectura ni significado de los componentes.

## 16. Herencia para productos open source

### 16.1 Elementos compartidos

Todos los productos vinculados a Edhutech deben heredar:

- Retícula y escala de espaciado.
- Tipografías base.
- Geometría y tratamiento de bordes.
- Iconografía.
- Comportamiento de botones, enlaces y estados.
- Principios de movimiento.
- Lógica del *corner line work*.
- Estándares de accesibilidad.

### 16.2 Variables permitidas

Cada producto puede modificar:

- Color de acento propio.
- Predominio light o dark.
- Densidad de información.
- Patrones visuales secundarios.
- Presencia de código, diagramas, comandos y documentación.
- Intensidad técnica de sus componentes.

### 16.3 Firma de relación

- El producto mantiene su propio nombre como protagonista.
- La relación con Edhutech aparece como `by Edhutech` o mediante una firma equivalente de baja jerarquía.
- No insertar el isotipo de Edhutech dentro del logo del producto.
- No cambiar el coral principal de Edhutech para adaptarlo al producto.

## 17. Contrato visual de tokens

Signal Editorial define los valores y roles visuales que la implementación debe respetar. La tecnología concreta, estructura de carpetas, configuración de Tailwind, Astro y demás decisiones de código pertenecen a `03-technical-architecture.md`.

### 17.1 Tokens obligatorios

La implementación debe conservar como mínimo:

- Paleta principal y roles semánticos definidos en la sección 4.
- Familias tipográficas y escala de la sección 5.
- Espaciado y contenedores de la sección 6.
- Radios, recortes y bordes de la sección 7.
- Principios de movimiento de la sección 12.
- Estados de foco y contraste de la sección 14.

Los componentes deben consumir **tokens semánticos**; no deben introducir colores, radios, tamaños o curvas arbitrarios cuando ya exista un token equivalente.

### 17.2 Componentes del sistema

La primera versión debe contar, como mínimo, con componentes reutilizables para:

- Logo e isotipo.
- Botón primario y secundario.
- Enlaces con acción.
- Tags y metadatos.
- Header y navegación.
- Language Switcher.
- Theme Toggle.
- Contenedor y sección temática.
- Tarjetas de servicios y proyectos.
- CTA.
- `CornerLine` y nodos gráficos.

Un componente se comparte cuando representa un patrón estable y reutilizable. Los componentes específicos de un proyecto o módulo no deben promoverse al sistema global antes de demostrar reutilización.

## 18. Catálogo visual `/ui`

La implementación mantendrá un catálogo interno `/ui` que renderiza **los componentes reales** del sitio y permite verificar Signal Editorial antes de reutilizarlos en páginas finales. La arquitectura y forma de implementación del catálogo se define en `03-technical-architecture.md`.

El catálogo debe permitir revisar:

- Paleta y contraste.
- Familias, pesos y escala tipográfica.
- Espaciado y contenedores.
- Botones, enlaces, etiquetas e iconografía.
- Estados `default`, `hover`, `focus-visible`, `active` y `disabled` cuando correspondan.
- Componentes en Light y Dark Theme.
- Tonos `default` e `inverse`.
- Header con selector de idioma, selector de tema y CTA.
- Tarjetas, CTA, `CornerLine` y patrones de proyecto.
- Casos responsive representativos.
- Navegación por teclado y reducción de movimiento.

`/ui` es una herramienta de validación visual, no una segunda implementación del sistema.

## 19. Lista de control

Antes de aprobar una nueva pieza, comprobar:

- ¿Se reconoce la jerarquía sin depender del coral?
- ¿El coral funciona como señal y no como relleno dominante?
- ¿La tecnología se comunica mediante estructura y forma?
- ¿El *corner line work* guía la mirada o solo decora?
- ¿La alternancia light/dark tiene una razón narrativa?
- ¿El logo se mantiene intacto y legible?
- ¿Las tipografías respetan sus roles?
- ¿Los estados interactivos funcionan con teclado y contraste suficiente?
- ¿La versión móvil conserva la intención sin exceso de líneas?
- ¿La pieza podría pertenecer a Edhutech sin necesidad de clichés tecnológicos?

## 20. Decisiones cerradas y elementos operativos

### Cerrado

- Nombre: Edhutech.
- Frase marco: Producto, tecnología y negocio.
- Dirección: Signal Editorial.
- Coral principal: `#F04F3D`.
- Fondo dark: `#0D1020`.
- Logo: esquinas opuestas, sin alterar el icono.
- Wordmark: Oxanium SemiBold.
- Titulares: Space Grotesk.
- Texto: Inter.
- Metadatos: IBM Plex Mono.
- Light Theme como experiencia predeterminada y Dark Theme seleccionable.
- Tono de sección `default` / `inverse` para conservar contraste editorial en ambos temas.
- *Corner line work* como recurso distintivo.
- Language Switcher ES/EN y Theme Toggle como controles utilitarios del Header.
- Tokens semánticos como contrato entre diseño e implementación.
- Catálogo visual `/ui` usando los componentes reales.
- Las decisiones de tecnología e implementación viven en `03-technical-architecture.md`.

### Tokens operativos v1

Pueden refinarse durante la implementación sin cambiar la identidad:

- Escala tipográfica exacta.
- Márgenes y ancho máximo.
- Tamaños mínimos y área de seguridad del logo.
- Radios, duración de movimiento y detalles de estados.
- Porcentaje exacto de coral por composición.

## 21. Referencia visual

La lámina maestra asociada es **`Edhutech-Signal-Editorial-corregido.png`**. El color coral plano de esa versión fue verificado como `#F04F3D`.

La lámina ilustra la dirección; este documento prevalece para reglas de accesibilidad, comportamiento, responsive e implementación.

---

**Definición final:** Signal Editorial combina coral rojizo, Light/Dark global, contraste editorial por secciones, geometría modular y un sistema propio de *corner line work*, preparado para generar variantes Builder sin perder la identidad de Edhutech.
