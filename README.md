# ShipYard

ShipYard is a responsive product catalog built with Next.js 16, React 19, and TypeScript.

## Live Website

https://shaikziya1810-jpg.github.io/shipyard/

## GitHub Repository

https://github.com/shaikziya1810-jpg/shipyard

## Features

- Responsive storefront and navigation.
- Eight products across four categories.
- Individual product detail pages.
- Product descriptions and specifications.
- Custom loading, error, and not-found pages.
- Error retry functionality.
- Static product generation.
- GitHub Pages deployment with GitHub Actions.

## Performance Optimizations

1. **Image compression:** Optimized product images using Pillow.
2. **Next.js Image:** Explicit width, height, and responsive sizes.
3. **Homepage image preload:** Wave Runner image preload in `app/components/ProductCard.tsx`.
4. **Product detail image preload:** Main image preload in `app/products/[id]/page.tsx`.
5. **Font optimization:** DM Sans and Space Grotesk configured with `next/font/google` in `app/layout.tsx`.
6. **Code splitting:** Reviews component loaded using `next/dynamic` in `app/page.tsx`.
7. **Static generation:** Product pages generated using `generateStaticParams()`.
8. **Static hosting:** Static export, base path, and image configuration in `next.config.ts`.

## Implementation Evidence

| Feature | Source file |
|---|---|
| Font optimization | `app/layout.tsx` |
| Dynamic imports | `app/page.tsx` |
| Homepage image preload | `app/components/ProductCard.tsx` |
| Detail image preload | `app/products/[id]/page.tsx` |
| Loading state | `app/loading.tsx` |
| Error and retry | `app/error.tsx` |
| Not-found handling | `app/not-found.tsx` |
| Responsive styling | `app/globals.css` |
| Deployment | `.github/workflows/deploy.yml` |

## Product Pages

- [Wave Runner](https://shaikziya1810-jpg.github.io/shipyard/products/wave-runner/)
- [Cloud Step](https://shaikziya1810-jpg.github.io/shipyard/products/cloud-step/)
- [Pulse Buds](https://shaikziya1810-jpg.github.io/shipyard/products/pulse-buds/)
- [Studio Headphones](https://shaikziya1810-jpg.github.io/shipyard/products/studio-headphones/)
- [Pulse Watch](https://shaikziya1810-jpg.github.io/shipyard/products/pulse-watch/)
- [Fit Band](https://shaikziya1810-jpg.github.io/shipyard/products/fit-band/)
- [Smart Desk Lamp](https://shaikziya1810-jpg.github.io/shipyard/products/smart-desk-lamp/)
- [Power Bank](https://shaikziya1810-jpg.github.io/shipyard/products/power-bank/)

## Testing

- `npm run lint` — Passed.
- `npm run build` — Passed.
- Homepage checked with all eight products.
- Individual product details checked.
- Product images checked.
- Unknown product handling checked.

## Lighthouse Results

**Mobile Performance: 94/100**

- Tested URL: https://shaikziya1810-jpg.github.io/shipyard/
- Device: Mobile
- Category: Performance
- Test date: December 23, 2026.

### Lighthouse Screenshot

![ShipYard Mobile Lighthouse Performance 94](./lighthouse-mobile.png)

## Deployment

The project uses GitHub Actions to deploy the static export to GitHub Pages from the `main` branch.
