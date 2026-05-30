# Mi Coach — tu plan hacia las metas

Aplicación web personal tipo **coach de vida / asistente integral**. Centraliza tus
datos (gimnasio, nutrición, peso, estudio, proyectos, finanzas, hábitos y journal) y
usa IA (Claude) para **ordenar tu día** y guiarte como un entrenador hacia tus metas.

Todo es **manual y local**: no depende de relojes inteligentes ni sensores. Tus datos
viven en tu computadora en una base SQLite.

> El propósito central es ser **el plan** que te lleva a cumplir tus metas, no solo un
> registro de datos.

---

## ✨ Qué hace

- **Metas en el centro.** Cada meta tiene métrica, valor actual, objetivo y fecha
  límite. La app grafica el avance, te dice si vas **on-track / atrasado** (verde,
  amarillo, rojo) y qué **ritmo** necesitás para llegar a tiempo.
- **Ciclo del día (el coach en acción):**
  - **Check-in al despertar:** sueño (a qué hora te dormiste/despertaste + calidad),
    energía y horarios reales de hoy (facultad, gym, compromisos).
  - **Plan del día:** la IA arma un plan a medida de tus horarios y prioridades, y
    **justifica cada bloque con la meta** que ayuda a cumplir. Botón para regenerar y
    chat para ajustar.
  - **Registrar día:** una pantalla de carga rápida (agua, comidas, suplementos,
    estimulantes, peso, nota).
  - **Cierre y rundown nocturno:** qué registraste y qué te quedó pendiente, qué
    conviene dejar listo para mañana, y a qué hora dormir (cierra el ciclo del sueño).
- **Review semanal:** consigna de reflexión que rota cada semana + resumen de la IA
  cruzando todos tus datos y comparando con la semana anterior. Historial navegable.
- **Módulos:** Gimnasio (series, PRs automáticos, volumen por grupo, plantillas
  Push/Pull/Legs), Nutrición (macros + rachas), Peso (tendencia + promedio móvil),
  Estudio (materias, horas, pruebas priorizadas), Proyectos (tareas, deadlines, %),
  Finanzas (ingresos/gastos/ahorro + panel de negocio web), Hábitos y salud, Journal.
- **Asistente de IA:** chat con acceso a todos tus datos, análisis de rutina de gym y
  recomendaciones proactivas, siempre conectadas a tus metas.
- **Extras:** PWA instalable, export/import de todos los datos (JSON) y export por
  módulo (CSV), indicadores de estado y recordatorios dentro de la app.

---

## 🧱 Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (tema dark, acento violeta/índigo)
- **Prisma** + **SQLite** (local, sin servicios externos)
- **Recharts** (gráficos)
- **API de Anthropic (Claude)** para la IA
- **PWA** (manifest + service worker)

---

## 🚀 Cómo correrlo

Necesitás **Node.js 18.18+** (recomendado 20 o 22+).

```bash
# 1. Instalar dependencias
npm install

# 2. Crear la base de datos y cargar datos iniciales (config + 3 metas + ejercicios + plantillas)
npm run setup

# 3. Levantar la app en desarrollo
npm run dev
```

Abrí **http://localhost:3000**.

> La app funciona **sin la API key**: vas a poder cargar y ver todos tus datos. Solo las
> funciones de IA (plan, cierre nocturno, review, chat, análisis de gym) necesitan la
> clave y, si falta, te avisan con un mensaje claro en vez de romper.

### Configurar la API key de Anthropic (IA)

1. Conseguí tu clave en <https://console.anthropic.com/>.
2. Abrí el archivo **`.env`** (en la raíz del proyecto) y completá:

   ```env
   ANTHROPIC_API_KEY=tu_clave_aca
   ANTHROPIC_MODEL=claude-sonnet-4-6
   ```

3. Reiniciá la app (`Ctrl+C` y de nuevo `npm run dev`).

Modelos posibles en `ANTHROPIC_MODEL`:

| Modelo | Para qué |
| --- | --- |
| `claude-sonnet-4-6` | **Recomendado**: mejor balance costo/calidad |
| `claude-opus-4-8` | Máxima calidad (más caro) |
| `claude-haiku-4-5` | Más barato y rápido |

---

## 📦 Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Servir el build de producción (necesario para instalar la PWA) |
| `npm run setup` | Crea la base y siembra datos iniciales |
| `npm run db:seed` | Vuelve a sembrar (idempotente) |
| `npm run db:reset` | **Borra** y recrea la base desde cero, y siembra |

---

## 📱 Usarla en el celular

La app está pensada **mobile-first**: en pantallas chicas tenés una **barra inferior**
con los accesos del día a día (Inicio · Coach · Registrar · Chat · Menú) y el menú
completo se abre desde “Menú”.

Como corre en tu compu, para abrirla en el teléfono (en la **misma red WiFi**):

1. Corré `npm run dev` en la compu.
2. Mirá la línea **Network** que imprime (ej. `http://192.168.1.40:3000`).
3. En el celular, abrí esa dirección en el navegador. (Si no carga, permití el puerto
   3000 en el firewall de Windows para redes privadas.)

### Instalarla como app (PWA)

El service worker (instalable + offline) **requiere HTTPS** o `localhost`. Por una IP
`http://192.168.…` los navegadores no permiten instalarla. Tres caminos:

- **Solo usarla como web:** abrí la IP de red y agregala a favoritos. Funciona todo
  (los datos viven en la compu).
- **Instalarla de verdad (HTTPS):** levantá un túnel HTTPS gratis, por ejemplo
  `npx cloudflared tunnel --url http://localhost:3000`, abrí el link `https://…` en el
  celular y usá “Agregar a pantalla de inicio”.
- **Producción local:** `npm run build && npm start` (sirve el build optimizado; el SW
  se activa en producción).

---

## ☁️ Deploy en Vercel (con PostgreSQL)

Vercel es serverless, así que **no sirve SQLite** (filesystem efímero). La app usa
**PostgreSQL**. Pasos:

1. **Creá una Postgres gratis.** Lo más fácil: en el dashboard de Vercel → **Storage →
   Create Database → Postgres** (te da las conexiones). O usá [Neon](https://neon.tech).
2. **Anotá las dos cadenas de conexión:** la **pooled** (host con `-pooler`) y la
   **directa** (sin `-pooler`).
3. **Cargá las variables de entorno en Vercel** (Project → Settings → Environment
   Variables), para *Production* (y *Preview* si querés):

   | Variable | Valor |
   | --- | --- |
   | `DATABASE_URL` | la cadena **pooled** (`...-pooler...?sslmode=require`) |
   | `DIRECT_URL` | la cadena **directa** (sin `-pooler`) |
   | `ANTHROPIC_API_KEY` | tu clave de Anthropic (o vacía) |
   | `ANTHROPIC_MODEL` | `claude-sonnet-4-6` |

4. **Creá las tablas en la base (una sola vez).** Desde tu compu, con esas mismas
   conexiones en tu `.env`:
   ```bash
   npx prisma db push        # crea las tablas
   npx prisma db seed        # opcional: 3 metas + ejercicios + plantillas
   ```
5. **Deploy:** importá el repo en Vercel y dale *Deploy* (o `git push`). El build corre
   `prisma generate && next build`, así que el cliente de Prisma siempre se genera.

> El build **no se conecta a la base** (las páginas son `force-dynamic`), así que no
> falla por temas de DB. Si algo falla en runtime con "tabla no existe", es que faltó
> el paso 4 (`prisma db push`).

Bonus: al estar en Vercel con HTTPS, la **PWA sí se puede instalar** en el celular.

## 💾 Backup de tus datos

En **Datos / Backup** podés:

- **Exportar** todo a un archivo **JSON** (backup completo) o por módulo a **CSV**.
- **Importar** un backup JSON (reemplaza los datos actuales).

La base SQLite está en `prisma/dev.db`.

---

## 🗂️ Estructura

```
prisma/
  schema.prisma      Modelo de datos (metas, módulos, coach, review, chat)
  seed.ts            Datos iniciales
src/
  app/               Rutas (App Router): dashboard, módulos, coach, review, chat, api/
  actions/           Server Actions (CRUD con validación zod)
  components/        UI, navegación, gráficos y formularios por módulo
  lib/               db, ia (Anthropic), fechas TZ-safe, cálculo de metas, contexto IA
public/              manifest, service worker e iconos (PWA)
```

---

## 🔒 Privacidad

Todos los datos son **locales** (SQLite en tu compu). Lo único que sale a internet son
los textos que le mandás a la IA (tu contexto) cuando usás las funciones de Claude.

---

## ⚠️ Aviso

Las recomendaciones de la IA son **generales**, con rangos saludables. **No** son
asesoramiento médico ni profesional. Ante dudas de salud, consultá con un profesional.
