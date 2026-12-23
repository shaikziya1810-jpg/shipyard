
# ShipYard

ShipYard is a responsive product catalog built with Next.js 16, React 19, and TypeScript. It features eight products across Sneakers, Audio, Wearables, and Gadgets.

## Live Website

https://shaikziya1810-jpg.github.io/shipyard/

## GitHub Repository

https://github.com/shaikziya1810-jpg/shipyard

## Technologies

- Next.js 16.5.3
- React 19
- TypeScript
- CSS
- Next.js Image
- next/font
- GitHub Actions

## Features

- Responsive storefront and product catalog.
- Eight products across four categories.
- Individual product detail pages.
- Product descriptions and specifications.
- Custom loading state.
- Custom error state with retry functionality.
- Custom not-found page in `app/not-found.tsx`.
- Static product generation using `generateStaticParams()`.
- GitHub Pages deployment using GitHub Actions.

## Performance Optimizations

1. **Optimized images:** Product images were compressed using Pillow to reduce file sizes.
2. **Next.js Image:** Product images use explicit width, height, and responsive `sizes` attributes.
3. **Main image preload:** The Wave Runner homepage image uses Next.js Image `preload` to prioritize the main catalog image.
4. **Product detail preload:** The main image on individual product pages also uses `preload`.
5. **Responsive images:** The `sizes` attribute provides appropriate image sizing for mobile and desktop layouts.
6. **Font optimization:** DM Sans and Space Grotesk are loaded using `next/font/google`.
7. **Code splitting:** The Reviews component is loaded using `next/dynamic`.
8. **Static generation:** Product detail pages are generated at build time.
9. **Static hosting:** Images use `unoptimized: true` because the site is deployed as a static export on GitHub Pages.

## Product Pages

- Wave Runner: /shipyard/products/wave-runner/
- Cloud Step: /shipyard/products/cloud-step/
- Pulse Buds: /shipyard/products/pulse-buds/
- Studio Headphones: /shipyard/products/studio-headphones/
- Pulse Watch: /shipyard/products/pulse-watch/
- Fit Band: /shipyard/products/fit-band/
- Smart Desk Lamp: /shipyard/products/smart-desk-lamp/
- Power Bank: /shipyard/products/power-bank/

## Error Handling

- `app/loading.tsx` provides a loading state.
- `app/error.tsx` provides an error message and retry button.
- `app/not-found.tsx` provides a custom not-found page.
- Unknown product IDs call Next.js `notFound()`.

## Local Development

Install dependencies:

```bash
npm install
Start the development server:

    npm run dev

Build the static website:

    npm run build

Run ESLint:

    npm run lint

## Deployment

The GitHub Actions workflow is located at:

`.github/workflows/deploy.yml`

The website is deployed to GitHub Pages from the `main` branch.

## Lighthouse Results

A fresh Lighthouse Mobile Performance test of the deployed GitHub Pages website is required.

The final score and screenshot will be added here after the live-site test.
