# Fase 3 – Diseño del Sistema

**Estado:** Diseño completo, listo para construcción
**Repositorio destino:** repo nuevo separado (pendiente de creación)

---

## 1. Base de datos (Supabase / Postgres)

Todas las tablas llevan `brand_id` desde el día 1 (multi-marca futuro sin rehacer nada).

```sql
-- Marcas
create table brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  audience text,
  goals text,
  tone text,
  visual_style text,
  website text,
  logo_url text,
  logo_variants jsonb default '[]',        -- [{label, url}]
  colors jsonb default '[]',               -- [{name, hex}]
  fonts jsonb default '[]',                -- [{role, family}]
  allowed_topics jsonb default '[]',       -- [string]
  forbidden_topics jsonb default '[]',
  frequent_words jsonb default '[]',
  forbidden_words jsonb default '[]',
  ctas jsonb default '[]',
  social_accounts jsonb default '{}',      -- {instagram: {...}, facebook: {...}, tiktok: {...}}
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Perfiles (los 2 usuarios se crean a mano en Supabase Auth)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'editor')),
  display_name text,
  created_at timestamptz default now()
);

-- Publicaciones
create table posts (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references brands(id),
  scheduled_at timestamptz not null,            -- fecha+hora de publicación (UTC)
  status text not null default 'draft' check (status in
    ('draft','pending_review','approved','scheduled','published','failed')),
  post_type text not null default 'image' check (post_type in ('image','reel')),
  platforms jsonb not null default '["instagram","facebook"]',
  caption text,
  hashtags jsonb default '[]',
  image_prompt text,                            -- prompt para el motor visual
  image_url text,                               -- asset final en Storage
  reel_plan jsonb,                              -- {idea, storyboard, script, scenes[], prompts[]}
  ai_meta jsonb,                                -- {provider, model, generation_batch_id}
  publish_results jsonb,                        -- {instagram: {id|error}, ...} por plataforma
  error_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index posts_brand_date on posts (brand_id, scheduled_at);
create index posts_status on posts (status);

-- Biblioteca
create table assets (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references brands(id),
  asset_type text not null check (asset_type in ('image','video','logo','brand_asset','prompt')),
  storage_path text,                            -- null para type='prompt'
  prompt_text text,                             -- solo para type='prompt'
  title text,
  tags jsonb default '[]',
  created_at timestamptz default now()
);

-- Centro de actividad
create table activity_log (
  id bigint generated always as identity primary key,
  brand_id uuid references brands(id),
  event_type text not null,                     -- generation|publish|error|change|automation
  summary text not null,
  detail jsonb,
  actor text not null default 'system',         -- system | n8n | email del usuario
  created_at timestamptz default now()
);
create index activity_brand_date on activity_log (brand_id, created_at desc);

-- Configuración por marca (clave/valor)
create table settings (
  brand_id uuid not null references brands(id),
  key text not null,
  value jsonb not null,
  updated_at timestamptz default now(),
  primary key (brand_id, key)
);
-- claves iniciales: publish_time ("13:00"), timezone ("America/Toronto"),
-- notification_emails ([...]), automation_enabled (true)
```

**RLS:** todas las tablas con RLS activado; política simple `authenticated` puede leer/escribir (solo hay 2 usuarios internos). n8n usa la service role key (salta RLS).

**Storage:** bucket `assets` (privado, URLs firmadas) con carpetas por marca: `brands/{brand_id}/...`

---

## 2. Máquina de estados de una publicación

```
draft ──> pending_review ──> approved ──> scheduled ──> published
                                              │
                                              └──> failed ──(reintento/edición)──> scheduled
```

- **W1 (generación)** crea posts en `pending_review`.
- El admin aprueba (individual o "Aprobar semana") → `approved`.
- **W2 (publicador)** toma los `approved` cuya hora llegó, marca `scheduled` mientras publica, y termina en `published` o `failed`.
- Si el lunes temprano el admin no tocó nada, W1 auto-aprueba (flujo del spec §17): un paso de n8n el lunes 9:00 AM pasa `pending_review` → `approved` y avisa por email.

---

## 3. Pantallas (App Router)

```
/login                → email + password (Supabase Auth)
/                     → Dashboard
/calendar             → semanal (default) y mensual
/calendar/[postId]    → editor de publicación (modal/página según viewport)
/branding             → formulario de marca por secciones
/library              → grid de assets + subida
/settings             → horarios, emails, proveedores IA, automatización
```

**Layout:** sidebar en desktop / tab bar inferior en móvil (mobile first). 5 íconos Lucide: LayoutDashboard, Calendar, Palette, FolderOpen, Settings.

### Dashboard
- 4 contadores (pendientes, aprobadas, programadas, publicadas) + tarjeta de errores si hay.
- Botón primario contextual: "Revisar semana" (si hay pending_review).
- Lista de actividad reciente (últimos 15 eventos de `activity_log`).

### Calendario
- Semana como columnas (desktop) / lista vertical por día (móvil).
- Tarjeta de post: miniatura, hora, estado (badge de color suave), plataformas.
- Drag & drop para mover de día (actualiza `scheduled_at`); tap abre el editor.
- Editor: caption, hashtags, imagen (regenerar / elegir de biblioteca), hora, plataformas, tipo, plan de reel si aplica, botones Aprobar / Devolver a borrador.

### Branding
- Secciones acordeón: Identidad, Logo y colores, Tipografía, Voz y tono, Temas, Palabras, CTAs, Redes y website.
- Autosave con debounce; sin botón "Guardar" global.

### Biblioteca
- Tabs por tipo + grid responsivo; subida drag & drop a Storage; prompts como tarjetas de texto.

### Configuración
- Hora de publicación y zona horaria; emails de notificación; selector de proveedor IA (texto e imagen); toggle de automatización; estado de la última ejecución de cada workflow.

---

## 4. Design System

- **Tokens Tailwind:** paleta neutra cálida (`stone`), un acento sobrio (azul grisáceo), radios `rounded-xl/2xl`, sombras `shadow-sm/md` suaves, tipografía **Geist** (o Inter), espaciado generoso.
- **Componentes base (~10):** Button, Input, Textarea, Select, Card, Badge (estados), Modal/Sheet, Toast, EmptyState, Skeleton.
- **Íconos:** Lucide, tamaño 20, `stroke-width 1.75`.
- Dark mode: no en MVP (una cosa menos).

---

## 5. Adaptadores de IA

```ts
// lib/ai/types.ts
interface TextProvider {
  generateWeekPlan(input: WeekPlanInput): Promise<GeneratedPost[]>
}
interface ImageProvider {
  generateImage(prompt: string, opts: ImageOpts): Promise<{ url: string }>
}
```

- `lib/ai/text/claude.ts` (Claude API) y `lib/ai/text/openai.ts`.
- `lib/ai/image/` misma interfaz (proveedor inicial configurable; diseño permite Flux, gpt-image, etc.).
- Selección por env: `AI_TEXT_PROVIDER`, `AI_IMAGE_PROVIDER`.
- El prompt de generación semanal se construye en `lib/ai/prompts.ts` con: brand completo + últimos 20 posts (para no repetir ideas) + fechas importantes del rango (Canadá, RD, diáspora — conocimiento del modelo, con año explícito) + reglas de calidad del spec (§13, §16).

---

## 6. API interna (consumida por n8n, protegida con `x-api-key: N8N_SECRET`)

| Endpoint | Método | Función |
|---|---|---|
| `/api/n8n/generate-week` | POST | Genera los 6 posts de la semana siguiente (texto + prompts + imágenes) y los guarda en `pending_review`. Devuelve resumen. |
| `/api/n8n/due-posts` | GET | Posts `approved` con `scheduled_at <= now()` listos para publicar. |
| `/api/n8n/posts/[id]/result` | POST | n8n reporta éxito/fallo por plataforma → actualiza estado + `activity_log`. |
| `/api/n8n/auto-approve` | POST | Lunes AM: `pending_review` → `approved` si el admin no intervino. |

La publicación a redes (Meta Graph API para IG/FB, TikTok Content Posting API) la ejecuta **n8n** con sus propias credenciales; la app solo prepara y entrega el contenido.

---

## 7. Workflows n8n

**W1 – Generación semanal** · Cron domingo 9:00 PM Toronto
`POST /generate-week` → email Resend al admin con el resumen y link al calendario. Registra en `activity_log`.

**W2 – Publicador diario** · Cron cada día 12:55 PM Toronto
`GET /due-posts` → por cada post y plataforma: publicar vía API oficial → `POST /result`. Al final, email de éxito (todo publicado) o de error accionable.

**W3 – Auto-aprobación** · Cron lunes 9:00 AM Toronto
`POST /auto-approve` → si aprobó algo, email "La semana quedó aprobada automáticamente".

Los errores de cualquier workflow disparan email vía el error-workflow global de n8n.

---

## 8. Variables de entorno

```
NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY        (solo server)
ANTHROPIC_API_KEY / OPENAI_API_KEY
AI_TEXT_PROVIDER=claude          AI_IMAGE_PROVIDER=openai
N8N_SECRET                       (auth de los endpoints /api/n8n/*)
```

---

## 9. Estructura del repo nuevo

```
app/
  (auth)/login/
  (panel)/            → layout con sidebar/tabbar + guard de sesión
    page.tsx          → dashboard
    calendar/  branding/  library/  settings/
  api/n8n/
components/ui/        → design system
lib/
  supabase/           → clientes browser/server/service
  ai/                 → adaptadores
  dates.ts            → helpers de zona horaria Toronto
supabase/migrations/  → SQL de la sección 1
docs/                 → especificación + propuesta + este diseño
```
