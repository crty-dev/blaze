# Blaze website

Vite, React, TypeScript, Tailwind CSS and Magic UI. All website files are isolated in this folder.

## Local development

Use Node.js 22 or later.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The committed package-lock.json pins the frontend dependency tree.

## Magic UI

Registry sources retrieved using the Magic UI MCP server: retro-grid, aurora-text, shimmer-button, terminal, bento-grid, border-beam. The registry installs can be previewed and updated with the pinned shadcn CLI:

```bash
npx shadcn@4.24.1 view @magicui/retro-grid
npx shadcn@4.24.1 add @magicui/retro-grid @magicui/aurora-text @magicui/shimmer-button @magicui/terminal @magicui/bento-grid @magicui/border-beam --dry-run
```

Sources are already included in src/components/ui; do not overwrite local adjustments blindly. BentoGrid uses Lucide instead of a second icon dependency and a local link-compatible button.

## Feature evidence

- Native scene and quality API: src/lib.rs, src/window.rs, src/renderer.rs, src/quality.rs.
- Perspective: src/camera.rs and camera uniforms in src/renderer.rs.
- Textures: src/texture.rs and upload/sampling in src/renderer.rs.
- PBR: src/material.rs, src/renderer.rs, src/shaders/triangle.wgsl.
- Shadow map: src/shadow.rs, src/renderer.rs, src/shaders/triangle.wgsl.
- HDR: src/hdr.rs, src/renderer.rs, src/shaders/hdr.wgsl.

This verifies code presence in the local working tree, not support on every device or publication upstream. The roadmap identifies missing platform verification, model loading, and pending visual comparison of the four quality presets.

## Deployment

In GitHub Settings > Pages, choose GitHub Actions as the source. The separate pages.yml workflow builds web/dist and deploys on main changes touching web/ or the workflow. Existing ci.yml is unaffected. CNAME and public SEO assets are copied into dist by Vite.
