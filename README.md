# Portfolio · Carlos Rojas Sánchez

Portfolio personal de desarrollador backend (Java · Spring Boot · Odoo) con formación en diseño y marketing.

Está hecho a mano con **HTML, CSS y un poco de JavaScript**, sin frameworks ni proceso de compilación: se publica tal cual en GitHub Pages o Netlify.

## Estructura

```
├── index.html            Página única con todas las secciones
├── css/styles.css        Estilos mobile-first, organizados por tokens → base → componentes → secciones
├── js/main.js            Menú móvil, galería con <dialog> y botón de copiar email
└── assets/
    ├── fonts/            Archivo y JetBrains Mono (variables, woff2, autoalojadas)
    ├── img/              Imágenes optimizadas en WebP, en varios tamaños para srcset
    ├── docs/             CV en PDF
    └── favicon.svg
```

## Decisiones técnicas

- **Funciona sin JavaScript.** El JS solo mejora: sin él, el menú aparece desplegado, la galería enlaza a las imágenes grandes y el email sigue siendo un `mailto:`.
- **Rendimiento.** Fuentes autoalojadas con `preload` y `font-display: swap`, imágenes WebP con `srcset`/`sizes`, `loading="lazy"` y dimensiones explícitas para evitar saltos de maquetación.
- **Accesibilidad.** HTML semántico, enlace para saltar al contenido, foco visible, `aria-expanded` en el menú, `<dialog>` nativo para el visor (gestiona el foco y la tecla Escape), textos alternativos descriptivos y `prefers-reduced-motion`.
- **Sistema visual.** Paleta en variables CSS (cal, tinta y almagra), dos familias tipográficas y una escala fluida con `clamp()`.

## Ver en local

Cualquier servidor estático sirve, por ejemplo:

```bash
python -m http.server 8000
# → http://localhost:8000
```

## Publicar

- **GitHub Pages:** subir el repositorio y activar Pages en *Settings → Pages* sobre la rama `main` y la carpeta raíz.
- **Netlify:** arrastrar la carpeta a app.netlify.com/drop, o conectar el repositorio sin comando de build y con la raíz como carpeta de publicación.

La web está publicada en **https://carlosrojascode.github.io/**. Si cambia el dominio, hay que actualizar `og:url`, `og:image` y `canonical` en `index.html`.
