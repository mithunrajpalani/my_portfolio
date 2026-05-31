import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.29.36"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;

