import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites: async () => [{ source: "/review/:slug", destination: "/b/:slug" }],
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
};

export default nextConfig;
