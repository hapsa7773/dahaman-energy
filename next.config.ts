
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: allow opening `next dev` from another device on the local
  // network (e.g. a phone at http://192.168.x.x:3000). Without this, Next.js
  // blocks its dev resources for that origin, the page never hydrates, and
  // client features (preloader exit, mobile menu, forms) stop working.
  // A page that never hydrates also turns every next/link into a plain <a>,
  // so each navbar click becomes a full reload that replays the preloader.
  // That includes http://127.0.0.1:3000, which is not "localhost" to Next.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*", "172.*.*.*"],
  images: {
    qualities: [75, 82],
  },
};

export default nextConfig;
