# TarimaH — Propuesta UX 2 · "La conversación es la interfaz"

Versión alternativa centrada en **eliminar la fricción técnica**: nada de formularios ni jerga de CMS. El usuario *conversa* con Tari (su copiloto editorial) y todo se resuelve hablando. HTML + CSS + JS planos, rutas relativas `./`, **funciona abriendo `index.html` con `file://`** (sin servidor).

## Cómo verla

Doble clic en `index.html`.

Recorrido sugerido: **Empezar gratis → Onboarding (chat) → Inicio → escribir una idea → Crear (chat) → generación → Tu historia → Publicar.**

## Vistas

| Archivo | Qué es | Conversacional |
|---|---|:--:|
| `index.html` | Landing simple y amable | — |
| `login.html` | Acceso de un toque | — |
| `onboarding.html` | **Onboarding tipo chat** (nombre, temas, tono, color, voz) | ✅ |
| `inicio.html` | Dashboard: una sola pregunta grande + ideas listas para ti | — |
| `crear.html` | **Creación por chat** (ángulo, extensión) + generación amable | ✅ |
| `historia.html` | "Kit" de la historia: columna, podcast, imágenes, video, PDF, Instagram | — |
| `historias.html` | Tus historias con estado en lenguaje humano | — |
| `perfil.html` | **Perfil que se edita conversando** | ✅ |
| `ayuda.html` | **Ayuda conversacional** (FAQ por chat) | ✅ |
| `assets/` | `styles.css`, `app.js` (motor de chat + shell), `mock-data.js`, fuentes y logo |

## El motor de chat (reutilizable)

`TARIMAH.startConversation({ mount, script, start, composer, onSave, onEnd })` en `assets/app.js`.
Un *script* es un mapa de pasos; cada paso define los mensajes del bot, sugerencias (chips), si admite texto libre, y a qué paso saltar. Lo usan onboarding, crear, perfil y ayuda — la misma pieza, cuatro experiencias.

- Los mensajes del bot aparecen **secuencialmente** con indicador de "escribiendo…" y un retraso proporcional al largo del texto.
- Cada respuesta es un **toque a una sugerencia** o **una frase**. Tari siempre ofrece botones de "sugerencias de la IA" (incluido un *"💡 No sé, dame ideas"* para el nombre).
- Respeta `prefers-reduced-motion` (acorta los retrasos).

## Decisiones de UX frente a la propuesta 1

- **Sin formularios**: el onboarding y la configuración son conversaciones.
- **Lenguaje humano**: estados *En borrador · Lista · Publicada* en vez de "investigado/multimedia/distribuido". Desaparecen "logs" y tecnicismos del menú.
- **Inicio enfocado**: una pregunta grande ("¿Qué historia quieres contar hoy?") + *Sorpréndeme* + ideas listas para crear de un toque.
- **Menú mínimo**: Inicio · Mis historias · Tu perfil · Ayuda. Sidebar en escritorio, barra inferior en móvil.

## Notas

- Todo es maqueta: los botones simulan estados (toasts, modales, spinners); no hay envíos ni APIs.
- `localStorage` solo recuerda tu nombre/estilo entre pantallas (con fallback silencioso en `file://`).
