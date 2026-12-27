# Sitio estático con Decap CMS

Sitio de HTML/JS puro con panel de administración [Decap CMS](https://decapcms.org/) (antes Netlify CMS) que guarda el contenido como Markdown en el repositorio de GitHub.

## Estructura

```
admin/index.html   Panel de administración de Decap CMS
admin/config.yml   Configuración de colecciones y backend
pages/             Páginas estáticas (Markdown)
posts/             Posts del blog (Markdown)
posts/index.json   Índice generado de posts
js/site.js         Renderiza Markdown en el navegador
build.js           Genera posts/index.json
```

## Uso

1. Edita `admin/config.yml` y cambia `backend.repo` por `TU_USUARIO/TU_REPO`.
2. Sube el proyecto a GitHub.
3. Para el backend de autenticación tienes dos opciones:
   - **Git Gateway (recomendado con Netlify):** despliega en Netlify y deja `name: git-gateway`.
   - **GitHub directo:** cambia a `name: github` y configura un OAuth app de GitHub (ver docs de Decap CMS).
4. Abre `/admin/` en el sitio publicado e inicia sesión con GitHub.

## Desarrollo local

```bash
npm run build   # regenera posts/index.json
npm run dev     # build + servidor estático local
```

> Nota: tras crear/editar posts en el CMS, el archivo `.md` se guarda en GitHub. Ejecuta `npm run build` (o configura un GitHub Action) para regenerar `posts/index.json` y que aparezcan en la lista de posts.
