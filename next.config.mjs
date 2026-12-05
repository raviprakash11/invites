/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `EXPORT=1 npm run build` produces a fully static site in /out (GitHub Pages, Netlify, S3…)
  ...(process.env.EXPORT ? { output: 'export', images: { unoptimized: true } } : {}),
}
export default nextConfig
