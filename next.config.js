import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
  // modelowanie3D (github.com/fakindomin/modelowanie3d) - a separate,
  // fully client-side Vite/Three.js/Manifold(WASM) app, no backend of its
  // own - checked in as a static build under public/edytor/. Its own
  // `base: './'` already makes every asset path relative to wherever
  // index.html is served from, so the files just needed a home; this
  // rewrite is only for the bare "/edytor" entry URL (no trailing slash,
  // no file extension) - every other request under /edytor/* already
  // matches a real file in public/ and Next serves it directly.
  async rewrites() {
    return [{ source: "/edytor", destination: "/edytor/index.html" }];
  },
};

export default nextConfig;
