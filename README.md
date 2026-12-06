# Math Proofs (`pnowell.github.io/math`)

Math proofs, derivations, and interactive notes migrated from [mathproofs.blogspot.com](https://mathproofs.blogspot.com/), built with **Astro + MDX + KaTeX** and deployed via **GitHub Actions** to GitHub Pages.

## Local Development

```bash
npm install
npm run dev       # Live preview at http://localhost:4321/math/
npm run build     # Production static build in ./dist
```

## Authoring

- **Articles:** Add `.md` or `.mdx` files in `src/content/posts/`. Standard LaTeX math (`$...$` inline, `$$...$$` display) is pre-rendered at build time with KaTeX.
- **Interactive demos:** Use `.mdx` and import Astro/JS components directly inside a post.
- **Downloadable PDFs:** Place an optional `tex/<slug>/article.tex` file and set `pdf: <slug>.pdf` in the post's frontmatter. GitHub Actions compiles it automatically during deployment.
- **TikZ diagrams:** Place standalone `.tex` TikZ files in `diagrams/` — GitHub Actions compiles them via `latex` + `dvisvgm` to `public/diagrams/<name>.svg`.
