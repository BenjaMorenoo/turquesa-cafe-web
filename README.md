# Turquesa Café: propuesta de rediseño web

Sitio estático en HTML, CSS y JavaScript. No necesita instalación ni compilación.

- `index.html`: inicio
- `contacto.html` y `contacto.js`: contacto, horario y reservas por WhatsApp
- `styles.css`: estilos
- `img/`: fotos y logo

## Verlo en tu computador

    npx serve .

## Vercel

Importa el repositorio y elige **Other** como Framework Preset. Deja vacíos Build Command y Output Directory.

## Antes de publicarlo como sitio oficial

- Reemplazar las fotos y el logo por los originales (los actuales salen de capturas de turquesacafe.cl).
- Agregar los festivos variables en `FESTIVOS_VARIABLES`, dentro de `contacto.js`.
- Quitar la etiqueta `robots` con `noindex` en las dos páginas.
