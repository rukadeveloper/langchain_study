import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Enable filesystem caching for faster `next dev` rebuilds
    turbopackFileSystemCacheForDev: true,
  },
}

export default nextConfig
