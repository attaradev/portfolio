/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Baked into the bundle so the year count hydrates with the build-time value, then updates
  // to the visitor's date (components/years.tsx).
  env: {
    BUILD_DATE: new Date().toISOString(),
  },
  // Security headers can't be set from a static export; GitHub Pages controls them.
  // If hosting ever moves to a server runtime, add a headers() config here.
}

export default nextConfig
