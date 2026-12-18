/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';
import type { Plugin } from 'vite';

/**
 * Content-Security-Policy for production builds. Only the documented public
 * APIs (Lichess explorer/API, Chess.com published data) may be contacted;
 * no third-party scripts, fonts or trackers. Not applied in dev because the
 * React refresh preamble is an inline script.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://explorer.lichess.ovh https://lichess.org https://api.chess.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

function cspPlugin(): Plugin {
  return {
    name: 'chess-quest-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`);
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cspPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'stockfish/*.js', 'stockfish/*.wasm', 'stockfish/COPYING.txt'],
      manifest: {
        name: 'Chess Quest — Personal Chess Academy',
        short_name: 'Chess Quest',
        description: 'A local-first chess training academy: lessons, puzzles, Stockfish analysis and spaced repetition.',
        theme_color: '#16140f',
        background_color: '#16140f',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache the app shell, the bundled content (lessons, puzzles, openings)
        // and the Stockfish engine so every essential feature works offline.
        globPatterns: ['**/*.{js,css,html,svg,png,wasm,json,txt,woff2}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: '/index.html',
        // Never cache third-party API responses (Lichess explorer etc.).
        runtimeCaching: [],
      },
      devOptions: { enabled: false },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
  },
  worker: { format: 'es' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // Content verification runs the real engine over every lesson and takes minutes: npm run data:verify
    // The difficulty ladder plays engine-vs-engine matches (slow): npm run engine:ladder
    include: process.env.VERIFY ? ['scripts/**/*.verify.test.ts'] : process.env.LADDER ? ['scripts/**/*.ladder.test.ts'] : ['src/**/*.test.{ts,tsx}'],
    testTimeout: 30000,
    css: false,
  },
});
