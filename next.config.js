/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // static site: `next build` writes ./out
  output: "export",
  // a static export has no image optimization server
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
