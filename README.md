# solnu — Portfolio

Portfolio de Sol Nuñez Irigoyen. Sitio estático en HTML, CSS y JavaScript, con versiones en español e inglés.

Sitio actual: https://solnu-portfolio.docilecow9.chatgpt.site/

## Vista local

Desde esta carpeta, ejecutar:

```sh
python3 -m http.server 8000
```

Abrir http://localhost:8000. Se requiere un servidor local porque el sitio carga `pages.json` mediante `fetch`.

## Archivos

- `index.html`: documento principal.
- `style.css` y `responsive.css`: estilos y adaptación a pantallas.
- `app.js`: navegación y galerías.
- `language.js`: español e inglés.
- `contact.js`: copia del correo de contacto.
- `effects.js`: sonidos y animaciones.
- `pages.json` y `assets/`: contenido, imágenes y previews.

No necesita compilación. Las imágenes y videos forman parte del portfolio; su publicación en este repositorio no otorga una licencia de reutilización.

## Recursos externos

Algunos recursos multimedia se cargan desde la web original para conservar su calidad. El sitio necesita conexión a internet y que ese alojamiento siga disponible. Los recursos externos están declarados en `pages.json`.
