# Aaroh Jha — Portfolio

A restrained, artwork-led portfolio for Aaroh Jha, built as a static Astro site. It contains six launch projects, individual project pages, About and Contact pages, responsive artwork delivery, and a GitHub Pages workflow.

The separate Paradise Terminal archive is linked externally and is not part of this project.

## Local development

Requirements: Node.js 22+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

Astro prints the local preview URL, normally `http://localhost:4321/`.

Run the production checks and build:

```bash
pnpm build
pnpm preview
```

## Where to edit content

- `src/data/projects.ts` — project order, publishing state, titles, categories, descriptions, images, alt text and optional recognition.
- `src/data/site.ts` — email, Instagram, location, availability, archive URL and site-level text.
- `src/pages/about.astro` — About copy.
- `src/pages/contact.astro` — contact-page presentation.
- `src/styles/global.css` — colour, typography and global spacing.

### Reorder a project

Change its `order` value in `src/data/projects.ts`. The homepage and next-project navigation are generated from the same sorted data.

### Publish a reserve project

Reserve projects already use the same data structure. Review and complete the project copy, then set `published: true` and choose its `order`. Its homepage card and static `/work/<slug>/` route will be generated automatically.

### Add a future project

1. Add optimized source artwork under `src/assets/artworks/selected/<slug>/`.
2. Import the images in `src/data/projects.ts`.
3. Add one project object with a unique slug, metadata, description, cover and gallery images.
4. Set `published: true` when ready.

Astro derives responsive WebP sizes from the supplied artwork without cropping it.

### Optional recognition

Projects support an optional recognition block:

```ts
recognition: {
  enabled: true,
  text: 'Exact approved wording and attribution.',
}
```

Leave it disabled until wording and attribution are explicitly approved.

## Missing launch details

`contactEmail`, `instagramUrl` and `siteUrl` are intentionally empty in `src/data/site.ts` because they were not supplied. Empty email/social values are omitted from the public interface. Add verified values before the public launch.

## GitHub Pages deployment

Create a **new repository for this portfolio**. Do not use or modify the Paradise Terminal repository.

1. Push this project to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. In **Settings → Secrets and variables → Actions → Variables**, configure the values below when the defaults do not apply.

### Standard project URL

For `https://<username>.github.io/<repository>/`, the workflow defaults are correct:

- `SITE_URL`: `https://<username>.github.io`
- `BASE_PATH`: `/<repository>`

The workflow derives both automatically. You may still set them explicitly.

### User site repository

For a repository named `<username>.github.io`, add:

- `SITE_URL`: `https://<username>.github.io`
- `BASE_PATH`: `/`

### Custom domain

Add:

- `SITE_URL`: `https://your-domain.example`
- `BASE_PATH`: `/`

Then configure the custom domain in GitHub Pages. If GitHub requires a `CNAME` file, add it under `public/CNAME` containing only the domain name.

All internal links, generated assets, the web manifest and favicon respect Astro's configured base path.

## Artwork

The 14 optimized WebP files came from the supplied `portfolio-codex-brief-and-artwork.zip`. The original-to-packaged mapping is preserved in `ASSET_MANIFEST.md`. Creative content is not altered or cropped. The build generates only responsive delivery variants.

## Accessibility and performance

- Semantic landmarks and heading hierarchy.
- Visible keyboard focus and a skip link.
- Descriptive alt text for every published artwork.
- No autoplay, tracking, cookies or client-side framework.
- Reduced-motion preferences respected.
- Responsive images generated at build time with dimensions reserved to prevent layout shift.
