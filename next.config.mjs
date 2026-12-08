/** @type {import('next').NextConfig} */

// Static export is only needed for GitHub Pages (set EXPORT_STATIC=1 in CI).
// Locally the app runs as a normal Next.js server build.
const isStaticExport = process.env.EXPORT_STATIC === '1'

// GitHub Pages serves the site from /<repo-name>/ unless the repo is <user>.github.io
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  ...(isStaticExport ? { output: 'export', images: { unoptimized: true } } : {}),
  basePath,
  assetPrefix: basePath || undefined,
  eslint: { ignoreDuringBuilds: true },
}

export default nextConfig
