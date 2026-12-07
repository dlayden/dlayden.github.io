# davidlayden.com

Source for David Layden's research website, built with [Quarto](https://quarto.org/).

## Preview locally

Open this folder in VS Code and run **Quarto: Preview** from the Command Palette. The site will open in a browser and refresh when a `.qmd` or style file changes.

From a terminal, the equivalent command is:

```bash
quarto preview
```

Draft posts remain visible during local preview and are excluded from normal production renders.

## Add a post

Create `posts/your-post/index.qmd` and begin with:

```yaml
---
title: "Post title"
date: 2026-10-15
description: "A one-sentence description."
draft: true
---
```

Write the rest in ordinary Markdown. Remove `draft: true` (or set it to `false`) when the post is ready for a future public build.

## NeurIPS poster QR code

`/neurips2026` currently redirects to the homepage through the `aliases`
entry in `index.qmd`. When the paper's post is ready, move that entry
(`- /neurips2026/index.html`) from the homepage's YAML header to the post's
YAML header. Render again, then commit and push the source and `docs/` together.
The printed QR code will stay the same while its destination changes.

## GitHub Pages

This folder is the local checkout of `dlayden/dlayden.github.io`.
Render the current site with:

```bash
quarto render
```

The generated website is in `docs/`. Commit the source and `docs/` together in
GitHub Desktop. Push only when ready to publish. In the repository's Pages
settings, use **Deploy from a branch**, **main**, **/docs**.

Keep the custom domain set to `www.davidlayden.com` and enable HTTPS when
available. The `CNAME` and `.nojekyll` files are included in the rendered site.

The older checkout in `_launch/github-pages/` was only an initial staging
copy; it is not the current release and should not be used for publishing.

The longer, pre-launch Research page is preserved in
`_drafts/research-before-neurips.qmd` for future editing. `_launch/`, `_drafts/`,
and `tmp/` are excluded from Git and from the rendered website.
