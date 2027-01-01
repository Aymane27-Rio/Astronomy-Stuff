# Cosmic Phenomena

A small multi-page website showcasing animated astronomy scenes (Solar System, Black Hole, Supernova, Pulsar, Galaxy) with educational facts.

The repository also contains an Expo / React Native app for Android and iOS. The app is a separate guest-first experience; saved chapters stay on the device and there is no account system.

## Quick start

- Open `index.html` directly in your browser, or run a simple local server:
  - Python 3: `python -m http.server 5500` then visit http://localhost:5500/
  - Node: `npx serve -p 5500`

## Continuous integration and deployment

The GitHub Actions workflow in `.github/workflows/ci-cd.yml` runs on pull requests and pushes to `main`. It checks local website links and anchors, installs the mobile app dependencies, runs lint and TypeScript checks, and exports the Expo web build. A successful push to `main` also publishes the static website to GitHub Pages. Pull requests run the checks but do not deploy.

The current pipeline publishes the website and validates the mobile app. Android and iOS installable builds can be added later when Expo EAS credentials and release targets are configured.

## Pages

- `index.html` – landing page
- `solar-system.html`
- `black-hole.html`
- `supernova.html`
- `pulsar.html`
- `galaxy.html`
- `skywatching.html` – alignments, star patterns, lunar phenomena, and light in Earth's atmosphere
- `physics.html` – fundamental forces, particles, and unification
- `about.html` – project purpose, learning approach, and topic guide
- `mobile-app.html` – clickable phone concept preview
- `mobile/` – native Android and iOS app

## Mobile app

1. Install Node.js LTS, then run `cd mobile` and `npm install`.
2. Start the development server with `npx expo start`.
3. Scan the QR code with Expo Go, or press `a` to open an Android emulator.

Android Studio is only needed for an emulator. Building locally for the iOS Simulator requires macOS and Xcode; Expo's cloud build service is an option from Windows when you're ready to create installable builds.

## Structure

- `assets/css/style.css` – shared styles
- `assets/js/main.js` – shared scripts (stars, info panel, transitions)
- `mobile/src/app/` – native screens and navigation
- `mobile/src/data/topics.ts` – astronomy chapter content for the app
