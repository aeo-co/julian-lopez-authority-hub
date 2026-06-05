/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // fully static: fastest to load, parse, and crawl (per the AEO spec)
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
