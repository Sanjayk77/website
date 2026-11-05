# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Run with Docker

Build and start the production website:

```sh
docker compose up --build -d
```

Open [http://localhost:8080](http://localhost:8080). The container serves the built site with Nginx and supports direct navigation to the app's pages.

Stop the website:

```sh
docker compose down
```

## Deploy to Vercel

Import the GitHub repository into Vercel and use these Vite settings:

- Framework preset: **Vite**
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`vercel.json` includes a rewrite so direct visits and refreshes on `/packages`, `/gallery`, `/about`, and `/contact` load the React app.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite/tree/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite/tree/main/packages/plugin-react-swc) uses [SWC](https://swc.rs)

## React Compiler

The React Compiler is not enabled on this template because of its impact on build performance. To add it, see the React documentation.

## Expanding the Oxlint configuration

For production applications, consider integrating type-aware lint rules.
