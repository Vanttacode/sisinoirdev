# sisinoir.dev — sitio web

Astro 7 + islas de React 19. HTML estático, sin JavaScript salvo el cotizador y el formulario (`client:visible`).

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run og       # regenera las imágenes Open Graph en public/og (requiere Playwright)
```

## Al conectar el dominio definitivo

En Vercel → proyecto → Settings → Environment Variables (Production):

| Variable | Valor |
|---|---|
| `SITE_URL` | `https://sisinoir.dev` (o el dominio elegido, sin barra final) |
| `INDEXABLE` | `true` |

Luego volver a desplegar. Mientras `INDEXABLE` no sea `true`, todas las páginas llevan `noindex` y robots.txt bloquea el rastreo, para que Google no indexe el dominio temporal de Vercel.

Después: agregar el dominio en Google Search Console y Bing Webmaster Tools, y enviar `/sitemap-index.xml`.

## SEO y buscadores de IA

- Respuesta corta (40–60 palabras) al inicio de cada página y artículo; subtítulos en forma de pregunta.
- JSON-LD: ProfessionalService, WebSite, Service + Offer, FAQPage, BreadcrumbList, BlogPosting, OfferCatalog.
- `/llms.txt`, `/llms-full.txt` y una versión `.md` de cada artículo (`/blog/<slug>.md`).
- robots.txt abre explícitamente GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended y otros.
- Sitemap, RSS, canonical, Open Graph con imagen propia por página.

## Escribir un artículo

Crear `src/content/blog/<slug>.md` con el frontmatter de los existentes (`title`, `description`, `resumen`, `pilar`, `publishedAt`, `keywords`, `faq`). Correr `npm run og` para su imagen.
