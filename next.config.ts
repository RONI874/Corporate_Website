import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow opening the dev server from other devices on the LAN
  // (dev-only setting; has no effect on production builds).
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
