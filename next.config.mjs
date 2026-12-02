import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Canonical page URLs end in "/" and "/about" redirects (308) to "/about/", so every page has one URL.
  // (skipTrailingSlashRedirect was only needed for the old static export; it made both forms return 200.)
  trailingSlash: true,
  compress: true,
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
