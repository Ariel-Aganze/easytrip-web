import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // build to a static `out/` folder → deploy as a Render Static Site
  trailingSlash: true, // each route becomes /path/index.html — clean static hosting
  images: { unoptimized: true }, // required for static export (no server image optimizer)
};

export default nextConfig;