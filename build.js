// Genera posts/index.json a partir de los .md en posts/.
// Uso: node build.js   (o: npm run build)
const fs = require("fs");
const path = require("path");

const POSTS_DIR = path.join(__dirname, "posts");
const OUT = path.join(POSTS_DIR, "index.json");

function parseFrontMatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim().replace(/^"|"$/g, "");
    data[key] = value;
  }
  return data;
}

const posts = fs.readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const slug = path.basename(f, ".md");
    const meta = parseFrontMatter(fs.readFileSync(path.join(POSTS_DIR, f), "utf8"));
    return { slug, title: meta.title || slug, date: meta.date || "", description: meta.description || "" };
  })
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

fs.writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`index.json generado con ${posts.length} post(s).`);
