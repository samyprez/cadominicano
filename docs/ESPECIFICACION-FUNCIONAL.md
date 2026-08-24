# Especificación Funcional – Plataforma de Automatización de Contenido con IA

**Versión:** 1.0 (MVP)
**Autor:** ChatGPT (Arquitectura Inicial)
**Cliente:** Amazing Solutions
**Desarrollador:** Claude Code (Claude Work 5)

---

## 1. Objetivo del Proyecto

Desarrollar una aplicación web privada para uso interno que permita automatizar la creación, revisión y publicación de contenido para redes sociales utilizando Inteligencia Artificial.

El objetivo principal es reducir el tiempo invertido en marketing de varias horas semanales a pocos minutos, manteniendo una calidad visual y editorial extremadamente alta.

La prioridad absoluta es:

- simplicidad
- velocidad de desarrollo
- facilidad de mantenimiento
- automatización

Esta **NO** será una aplicación SaaS en su primera versión.

Será únicamente para uso interno.

---

## 2. Filosofía del Proyecto

Antes de escribir código:

**Analiza completamente el proyecto.**

Si encuentras una forma más simple de construirlo sin perder funcionalidad: **úsala.**

No agregues funciones innecesarias.

No compliques el proyecto.

Siempre prioriza:

- menos código
- menos dependencias
- menos pantallas
- más productividad

---

## 3. Tecnologías

### Frontend

- Next.js
- React
- TypeScript
- TailwindCSS

### Backend

- Supabase
  - Authentication
  - Database
  - Storage

### Hosting

- Vercel

### Repositorio

- GitHub

### Automatización

- n8n

### IA

Debe poder trabajar con:

- Claude API
- OpenAI API

La aplicación debe estar preparada para permitir cambiar el proveedor de IA fácilmente.

---

## 4. Primera Versión (MVP)

La primera versión trabajará con:

**Una sola marca**

No construir todavía soporte completo para múltiples marcas.

Pero toda la arquitectura debe ser modular para que luego simplemente exista un botón:

**Agregar nueva marca**

y reutilice todo el sistema.

---

## 5. Usuarios

Solo dos usuarios:

- **Administrador**
- **Editor**

No crear:

- registros públicos
- recuperación compleja
- invitaciones
- facturación
- planes

Solo Login mediante Supabase.

---

## 6. Look & Feel

La aplicación debe sentirse como una aplicación diseñada por Apple.

Inspiración:

- Apple
- Notion
- Linear
- Raycast

Características:

- Mucho espacio en blanco.
- Minimalista.
- Muy limpia.
- Muy rápida.
- Sin colores fuertes.
- Sombras suaves.
- Esquinas redondeadas.
- Excelente tipografía.
- Diseño Mobile First.

Debe funcionar perfectamente desde el celular.

---

## 7. Iconografía

No utilizar iconos genéricos de baja calidad.

Utilizar únicamente bibliotecas premium como:

- SF Symbols (preferido)
- Lucide
- Phosphor
- Iconoir

Toda la aplicación debe utilizar una sola librería de iconos.

---

## 8. Módulos del MVP

### Dashboard

Mostrar:

- publicaciones pendientes
- publicaciones aprobadas
- publicaciones programadas
- publicaciones publicadas
- errores
- actividad reciente

### Branding

Aquí se configura completamente una marca.

Debe incluir:

- Logo
- Versiones del logo
- Paleta de colores
- Tipografías
- Tono de comunicación
- Descripción de la marca
- Audiencia
- Objetivos
- Temas permitidos
- Temas prohibidos
- Estilo visual
- Palabras frecuentes
- Palabras prohibidas
- Call To Action
- Redes sociales
- Website

Toda esta información será utilizada por la IA para generar contenido.

### Calendario

- Vista semanal.
- Vista mensual.
- Mostrar publicaciones.
- Permitir mover publicaciones.
- Permitir editar publicaciones.

### Biblioteca

Guardar:

- Imágenes
- Videos
- Logos
- Brand Assets
- Prompts

### Configuración

- Email
- APIs
- Horarios
- Automatizaciones

---

## 9. Generación Automática

Cada domingo en la noche, la IA deberá:

1. Analizar la marca.
2. Analizar publicaciones recientes.
3. Analizar calendario.
4. Analizar tendencias.
5. Analizar fechas importantes.
6. Generar automáticamente las publicaciones de la semana.

---

## 10. Cantidad de Publicaciones

Generar **una publicación diaria** de:

- Lunes
- Martes
- Miércoles
- Jueves
- Viernes
- Sábado

Domingo será utilizado únicamente para preparar el contenido de la semana siguiente.

---

## 11. Horario Inicial

Todas las publicaciones:

**1:00 PM — Hora de Toronto (Eastern Time)**

Más adelante la aplicación deberá aprender cuáles horarios funcionan mejor.

Pero nunca cambiarlos automáticamente.

Debe sugerirlos. El administrador decide.

---

## 12. Calendario Inteligente

La IA debe considerar automáticamente:

**Canadá**

- Feriados
- Fechas importantes
- Eventos nacionales

**República Dominicana**

- Fechas patrias
- Eventos históricos
- Tradiciones
- Celebraciones

También debe considerar fechas relevantes para la comunidad dominicana en Canadá.

---

## 13. Calidad del Contenido

- Nunca generar contenido genérico.
- Nunca repetir ideas.
- Nunca parecer escrito por IA.

Debe sentirse humano. Natural. Profesional.

---

## 14. Calidad Visual

Este punto es **CRÍTICO**.

Las imágenes deben parecer realizadas por un diseñador profesional.

- NO utilizar imágenes que parezcan hechas por ChatGPT.
- NO utilizar caricaturas.
- NO utilizar personas falsas evidentes.
- NO utilizar manos deformes.
- NO utilizar rostros artificiales.
- NO utilizar fondos genéricos.

Debe buscar siempre el mejor motor disponible para generar imágenes y videos.

La arquitectura debe permitir cambiar fácilmente el proveedor visual.

---

## 15. Reels

Cuando una publicación requiera Reel, la IA debe generar:

- idea
- storyboard
- guion
- escenas
- prompts

Utilizando herramientas modernas capaces de producir resultados hiperrealistas.

Evitar videos con apariencia artificial.

---

## 16. Texto en Imágenes

Mantener el texto al mínimo.

Las imágenes deben comunicar visualmente.

El texto debe vivir principalmente en la descripción del post.

---

## 17. Flujo de Revisión

**Domingo:** La IA genera todo.

**Lunes temprano:** El administrador recibe un resumen.

Si el administrador **no hace cambios**: todo continúa automáticamente.

Si **hace cambios**: se actualiza el calendario.

---

## 18. Automatización

Toda la automatización deberá ejecutarse mediante n8n.

La aplicación solo será el panel de administración.

**n8n será el motor.**

---

## 19. Publicación

La aplicación deberá enviar automáticamente las publicaciones a las redes configuradas utilizando las APIs oficiales disponibles.

No depender de Meta Business Suite para el flujo principal.

---

## 20. Notificaciones

Enviar email automáticamente cuando:

- Se genere el contenido semanal.
- Se publiquen correctamente todas las publicaciones.
- Exista un error.
- Una API falle.
- Una automatización falle.

El correo debe ser claro y accionable.

---

## 21. Centro de Actividad

Mantener historial completo de:

- Generaciones
- Errores
- Publicaciones
- Cambios
- Automatizaciones

---

## 22. Arquitectura

Todo debe ser modular.

Nunca duplicar código.

Cada módulo debe ser independiente.

La futura incorporación de nuevas marcas debe requerir únicamente crear una nueva configuración de branding.

---

## 23. Rendimiento

La aplicación debe sentirse extremadamente rápida.

Optimizar:

- consultas
- imágenes
- componentes
- carga inicial

---

## 24. Escalabilidad

Aunque la versión inicial será para una sola marca:

Toda la arquitectura debe permitir que en el futuro sea posible administrar múltiples marcas sin rehacer el sistema.

---

## 25. Roadmap del Desarrollo

Claude Code **NO** debe comenzar programando inmediatamente.

Debe seguir estas fases:

1. **Fase 1** — Analizar completamente este documento.
2. **Fase 2** — Proponer mejoras. Eliminar complejidad innecesaria. Sugerir arquitectura. Esperar aprobación.
3. **Fase 3** — Diseñar el sistema: base de datos, flujos, pantallas, componentes.
4. **Fase 4** — Construir el Design System.
5. **Fase 5** — Construir autenticación.
6. **Fase 6** — Construir Branding.
7. **Fase 7** — Construir Dashboard.
8. **Fase 8** — Construir IA.
9. **Fase 9** — Construir Automatización con n8n.
10. **Fase 10** — Pruebas. Optimización. Corrección de errores.

---

## 26. Definición de Éxito del MVP

La primera versión será considerada exitosa cuando permita:

- Iniciar sesión.
- Configurar una marca completa.
- Generar automáticamente las publicaciones semanales.
- Revisarlas y editarlas.
- Programarlas automáticamente.
- Publicarlas de lunes a sábado a la 1:00 PM (hora de Toronto).
- Enviar notificaciones por correo.
- Mostrar todo desde un dashboard limpio y rápido.

---

## 27. Regla Principal

Si en cualquier momento existe una forma más sencilla, más rápida o más elegante de implementar una funcionalidad sin perder calidad, esa opción debe ser elegida automáticamente.

La prioridad no es construir la aplicación más grande.

**La prioridad es construir la mejor aplicación posible con la menor complejidad posible.**
