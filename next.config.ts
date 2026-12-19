
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: allow opening `next dev` from another device on the local
  // network (e.g. a phone at http://192.168.x.x:3000). Without this, Next.js
  // blocks its dev resources for that origin, the page never hydrates, and
  // client features (preloader exit, mobile menu, forms) stop working.
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    qualities: [75, 82],
  },
};

export default nextConfig;
