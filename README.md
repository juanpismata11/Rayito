# Rayito · Buena vida café — sitio demo

Vite + React + react-router-dom + framer-motion. CSS escrito a mano (tokens + CSS Modules).

```bash
npm install
npm run dev      # http://localhost:5110
npm run build    # genera dist/
npm run preview  # sirve dist/ en el puerto 5110
```

- Datos del negocio: `src/data/site.js` (WhatsApp y horario marcados como EJEMPLO — confirmar).
- Carta: `src/data/menu.js` (precios de Uber Eats — confirmar en sucursal).
- Consejitos: `src/data/consejitos.js`.
- Diseño: `DESIGN.md` · Propuesta: `PITCH.md`.
- Formularios 100% front-end (sin envío real).
- GitHub Pages: `.github/workflows/deploy.yml` compila con `--base=/<nombre-del-repo>/` y copia `index.html` a `404.html` para las rutas. En el repo: Settings → Pages → Source: **GitHub Actions**.
