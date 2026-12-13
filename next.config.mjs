const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",          // static HTML in ./out, which is what GitHub Pages serves
  trailingSlash: true,       // /about/ -> about/index.html, friendliest for Pages
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
};
export default nextConfig;
