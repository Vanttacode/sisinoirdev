# Sisinoir Dev

Marca, kit de Instagram y reels de **Sisinoir Dev**, estudio de apps móviles, páginas web y programas a medida (reemplaza a Vantta Code).

- `ESTRATEGIA.md`: manual de marca, perfil, pilares, calendario, captions, reels, Ads y KPIs.
- `brand/`: logos (original, transparente, isotipo, wordmark negro y blanco) y tipografías.
- `instagram/src/`: generadores (`config.json` → textos y precios; `posts.cjs`, `extras.cjs`, `reels.cjs`; estilo en `lib.cjs`).
- `instagram/out/`: feed 1080×1350, historias y destacadas 1080×1920, foto de perfil y reels MP4.
- `kit/`: vitrina navegable (`node kit/build.cjs`).

```bash
NODE_PATH=$(npm root -g) node instagram/src/render.cjs
NODE_PATH=$(npm root -g) node instagram/src/reels.cjs
node kit/build.cjs
```

La web en Astro queda pendiente hasta elegir la plantilla.
