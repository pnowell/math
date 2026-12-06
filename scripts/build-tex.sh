#!/usr/bin/env bash
set -euo pipefail

mkdir -p public/pdfs public/diagrams

# 1. Compile full LaTeX articles: tex/<slug>/article.tex -> public/pdfs/<slug>.pdf
if [ -d tex ]; then
  for dir in tex/*/; do
    [ -d "$dir" ] || continue
    slug=$(basename "$dir")
    if [ -f "${dir}article.tex" ]; then
      echo "Compiling PDF for ${slug}..."
      (
        cd "$dir"
        pdflatex -interaction=nonstopmode -halt-on-error article.tex >/dev/null
        pdflatex -interaction=nonstopmode -halt-on-error article.tex >/dev/null
      )
      cp "${dir}article.pdf" "public/pdfs/${slug}.pdf"
    fi
  done
fi

# 2. Compile standalone TikZ diagrams: diagrams/<name>.tex -> public/diagrams/<name>.svg
if [ -d diagrams ]; then
  while IFS= read -r -d '' texfile; do
    rel="${texfile#diagrams/}"
    name="${rel%.tex}"
    outdir="public/diagrams/$(dirname "$rel")"
    mkdir -p "$outdir"
    echo "Compiling TikZ diagram ${rel}..."
    workdir=$(mktemp -d)
    cp "$texfile" "$workdir/diagram.tex"
    (
      cd "$workdir"
      latex -interaction=nonstopmode -halt-on-error diagram.tex >/dev/null
      dvisvgm --no-fonts -o diagram.svg diagram.dvi >/dev/null
    )
    cp "$workdir/diagram.svg" "public/diagrams/${name}.svg"
    rm -rf "$workdir"
  done < <(find diagrams -type f -name '*.tex' -print0)
fi
