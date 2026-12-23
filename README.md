# ShipYard

ShipYard is a responsive product catalog built with Next.js and TypeScript. Explore products across sneakers, audio, wearables, and gadgets.

## Live Website

https://shaikziya1810-jpg.github.io/shipyard/

## GitHub Repository

https://github.com/shaikziya1810-jpg/shipyard

## Technologies

- Next.js 16
- React 19
- TypeScript
- CSS
- Next.js Image
- next/font

## Features

- Responsive product catalog
- Product categories
- Individual product detail pages
- Optimized product images
- Loading, error, and not-found states
- Static site export
- GitHub Pages deployment with GitHub Actions

## Performance Optimizations

- Optimized product image files using Pillow.
- Used Next.js Image with width, height, and responsive sizes.
- Used image preload on the product detail image.
- Used next/font.
- Used dynamic imports for the Reviews component.

## Local Development

Install dependencies:

npm install

Start the development server:

npm run dev

Build the project:

npm run build

## Deployment

GitHub Actions workflow: `.github/workflows/deploy.yml`


## Lighthouse Results

Mobile Performance score: **91/100** on the locally served production
static export, tested on December 23, 2026.

The live GitHub Pages version will be measured after deployment.
This local score is not a live-site result.
