# Fase 2 – Análisis, Simplificaciones y Arquitectura Propuesta

**Estado:** ✅ Aprobada (2026-07-16)
**Basado en:** `docs/ESPECIFICACION-FUNCIONAL.md` v1.0

**Decisiones del administrador:**

1. El panel vive en un **repositorio nuevo separado** (no en `/admin` de este repo). Este repo conserva el sitio público.
2. Redes del MVP: **Instagram, Facebook y TikTok** (TikTok requiere aprobación de app en su portal de desarrolladores; la arquitectura lo incluye desde el día 1).
3. **Aprobados los 7 recortes** de la sección 2.
4. Email de notificaciones: **Resend**.

---

## 1. Hallazgo clave: el repositorio no está vacío

Este repo (`cadominicano`) ya contiene un prototipo de portal comunitario para la comunidad dominicana en Canadá (Next.js 15 + React 19 + Tailwind + Supabase, con datos mock: noticias, eventos, chat).

**Propuesta:** el panel de automatización vive en **este mismo repo**, bajo la ruta `/admin`, protegido por login. Beneficios:

- Un solo proyecto en Vercel, un solo Supabase, un solo repo.
- El sitio público (`/`) queda intacto y comparte marca, assets y base de datos.
- Cero infraestructura nueva.

---

## 2. Simplificaciones propuestas (recortes al MVP)

| # | Recorte | Justificación |
|---|---------|---------------|
| 1 | **"Analizar tendencias" fuera del MVP** | Requiere APIs externas de tendencias (costo + complejidad). La IA generará con: marca + publicaciones recientes + calendario + fechas importantes. Tendencias = v2. |
| 2 | **Sin tabla de fechas importantes** | Claude ya conoce los feriados de Canadá, las fechas patrias dominicanas y las celebraciones de la diáspora. Se le pasan por prompt con el año en curso. Si luego hacen falta fechas personalizadas (eventos propios), se agrega una tabla pequeña. |
| 3 | **Reels = solo texto en MVP** | Como dice el spec: idea, storyboard, guion, escenas y prompts (todo texto). La generación de video hiperrealista se conecta después detrás del mismo adaptador visual. |
| 4 | **Biblioteca = grid simple** | Subir, ver, etiquetar, borrar. Los prompts se guardan como assets de tipo `prompt`. Sin carpetas, sin versionado. |
| 5 | **Aprendizaje de horarios = v2** | El propio spec lo pospone. El MVP publica a la 1:00 PM Toronto, configurable por el admin. |
| 6 | **Iconos: Lucide** (no SF Symbols) | La licencia de SF Symbols solo permite uso en plataformas Apple, no en web. Lucide es la opción premium más cercana al estilo SF, ya optimizada para React. Una sola librería en toda la app. |
| 7 | **Sin panel de "Centro de Actividad" separado** | La actividad reciente vive en el Dashboard + una tabla `activity_log` consultable con filtros. Una pantalla menos. |

---

## 3. Arquitectura

### 3.1 Distribución de responsabilidades

```
┌─────────────────────────────────────────────────────────┐
│  Next.js (Vercel)                                       │
│  /            → sitio público (existente)               │
│  /admin/*     → panel (Dashboard, Calendario, Branding, │
│                 Biblioteca, Configuración)              │
│  /api/*       → endpoints que n8n consume (generar,     │
│                 marcar publicado, log)                  │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│  Supabase                                               │
│  Auth (2 usuarios) · Postgres · Storage (assets)        │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│  n8n (motor de automatización)                          │
│  W1: Domingo noche → generar semana (llama a la IA)     │
│  W2: Diario 1:00 PM Toronto → publicar aprobados        │
│  W3: Notificaciones por email (éxitos y errores)        │
└─────────────────────────────────────────────────────────┘
```

La app **nunca** ejecuta cron jobs. n8n lee y escribe Supabase directamente (service role) y llama a los endpoints `/api/*` cuando necesita lógica de la app (por ejemplo, el prompt de generación).

### 3.2 Adaptadores de IA (cambio de proveedor en 1 línea)

```
lib/ai/
  index.ts        → getTextProvider() / getImageProvider() según env
  text/claude.ts  → implementa TextProvider
  text/openai.ts  → implementa TextProvider
  image/…         → misma interfaz para el motor visual
```

`AI_TEXT_PROVIDER=claude|openai` y `AI_IMAGE_PROVIDER=…` en variables de entorno. Nada más que tocar.

### 3.3 Base de datos (6 tablas, todas con `brand_id` desde el día 1)

| Tabla | Contenido |
|-------|-----------|
| `brands` | Toda la configuración de Branding (sección 8 del spec). Campos estructurados + JSONB para listas (temas, palabras, CTAs, redes). |
| `profiles` | `user_id`, `role` (`admin` / `editor`). Usuarios creados a mano en Supabase. |
| `posts` | `brand_id`, fecha/hora programada, `status`, tipo (`image` / `reel`), caption, hashtags, prompts visuales, URL de imagen, plataformas destino, metadata de IA. |
| `assets` | Biblioteca: ruta en Storage, tipo (`image` / `video` / `logo` / `brand_asset` / `prompt`), etiquetas. |
| `activity_log` | Historial: generaciones, publicaciones, errores, cambios, automatizaciones. |
| `settings` | Clave/valor por marca: horario de publicación, emails de notificación, flags de automatización. |

**Estados de una publicación (máquina simple):**

```
draft → pending_review → approved → scheduled → published
                                          ↘ failed
```

Multi-marca futuro = insertar una fila en `brands` + un selector en la UI. Nada se rehace.

### 3.4 Pantallas (5, mobile first)

1. **Dashboard** — contadores por estado, errores, actividad reciente, acción rápida "Aprobar semana".
2. **Calendario** — vista semanal (principal) y mensual; arrastrar para mover, tocar para editar.
3. **Branding** — formulario por secciones de toda la identidad de marca.
4. **Biblioteca** — grid de assets con subida y filtros por tipo.
5. **Configuración** — horarios, emails, proveedores de IA, estado de automatizaciones.

### 3.5 Design System

- Tailwind con tokens propios (grises cálidos, sombras suaves, radios generosos, tipografía Inter o Geist).
- ~10 componentes base: Button, Input, Select, Card, Badge, Modal, Toast, EmptyState, Avatar, Skeleton.
- Sin librería de componentes externa (shadcn/Radix solo si un componente lo exige, p. ej. el Modal).

### 3.6 Publicación y email

- **Publicación:** n8n → APIs oficiales (Meta Graph API para Instagram/Facebook). Tokens guardados en n8n, no en la app.
- **Email:** Resend (o SMTP) desde n8n. La app no envía correos.

---

## 4. Preguntas abiertas (necesitan decisión del administrador)

1. ¿El panel vive en `/admin` de este repo manteniendo el sitio público? (recomendado)
2. ¿Qué redes sociales entran al MVP? (recomendado: Instagram + Facebook vía Meta Graph API)
3. ¿Se aprueban los 7 recortes de la sección 2?
4. ¿Proveedor de email para notificaciones? (recomendado: Resend)

---

## 5. Orden de construcción propuesto (Fases 3–10 del spec)

1. Migraciones SQL de Supabase + tipos TypeScript.
2. Design System (tokens + componentes base).
3. Auth + layout del panel (`/admin`).
4. Branding (primera pantalla completa, alimenta todo lo demás).
5. Posts + Calendario + Dashboard.
6. Biblioteca + Configuración.
7. Adaptadores de IA + endpoint de generación.
8. Workflows de n8n (W1, W2, W3).
9. Pruebas end-to-end y optimización.
