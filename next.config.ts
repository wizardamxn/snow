import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links (LinkedIn, past applications) still point at /resume.pdf.
  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/aman-ahmad-resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
