# Deployment Checklist & Performance Validation

## 1. Quick Deployment Checklist
- [ ] Run `npm run build` locally to ensure no TypeScript or integration errors.
- [ ] Verify `astro-icon` assets are correctly bundled in `dist/`.
- [ ] Ensure all images use the `<Image />` component with `alt` text.
- [ ] check `public/robots.txt` and `public/sitemap-index.xml` (if configured).

## 2. Performance & CSS Validation
- [ ] **Critical CSS**: Verify that the landing page CSS is within the `<head>`.
- [ ] **Core Web Vitals**:
    - LCP (Largest Contentful Paint) < 2.5s.
    - CLS (Cumulative Layout Shift) < 0.1.
    - FID (First Input Delay) < 100ms.
- [ ] **Image Optimization**: Ensure images are served in modern formats (WebP/AVIF) via Astro's native optimizer.

## 3. SEO & Accessibility
- [ ] Run Lighthouse or Axe-core on the build output.
- [ ] Verify `lang="es"` (or target language) in `<html>` tag.
- [ ] Check for unique `<h1>` on every page.
