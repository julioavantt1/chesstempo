const contentEl = document.getElementById("content");

async function loadMarkdown(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(`No se encontró ${url}`);
  return res.text();
}

function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    data[key] = value === '""' ? "" : value.replace(/^"|"$/g, "");
  }
  return { data, body: match[2] };
}

async function renderMarkdownFile(url) {
  const { data, body } = parseFrontMatter(await loadMarkdown(url));
  contentEl.innerHTML = marked.parse(body);
  document.title = data.title ? `${data.title} — Mi Sitio` : "Mi Sitio";
  return data;
}

async function renderPostList() {
  const res = await fetch("posts/index.json", { cache: "no-cache" });
  const posts = res.ok ? await res.json() : [];
  let html = "<h1>Posts</h1>";
  if (posts.length === 0) {
    html += '<p>No hay posts todavía. <a href="/admin/">Crear uno en el admin</a>.</p>';
  }
  for (const p of posts) {
    html += `<article>
      <h2><a href="posts/${encodeURIComponent(p.slug)}.html">${escapeHtml(p.title)}</a></h2>
      ${p.date ? `<p class="post-meta">${escapeHtml(p.date)}</p>` : ""}
      ${p.description ? `<p>${escapeHtml(p.description)}</p>` : ""}
    </article>`;
  }
  contentEl.innerHTML = html;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

async function renderPost(slug) {
  const { data, body } = parseFrontMatter(await loadMarkdown(`posts/${slug}.md`));
  contentEl.innerHTML = `<article>
    <h1>${escapeHtml(data.title || slug)}</h1>
    ${data.date ? `<p class="post-meta">${escapeHtml(data.date)}</p>` : ""}
    ${marked.parse(body)}
  </article>`;
  document.title = `${data.title || slug} — Mi Sitio`;
}

async function main() {
  const path = location.pathname;
  try {
    if (path.endsWith("/posts/index.html") || path.endsWith("/posts/")) {
      await renderPostList();
    } else if (path.match(/\/posts\/[^/]+\.html$/)) {
      const slug = path.match(/\/posts\/([^/]+)\.html$/)[1];
      await renderPost(decodeURIComponent(slug));
    } else {
      await renderMarkdownFile("pages/home.md");
    }
  } catch (err) {
    contentEl.innerHTML = `<p>Error cargando contenido: ${escapeHtml(err.message)}</p>`;
  }
}

main();
