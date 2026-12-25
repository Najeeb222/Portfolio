import type { NextConfig } from "next";

const config: NextConfig = {
  experimental: {
    inlineCss: true, // The styles come with the page, so the first screen does not wait for more files
  },
};

export default config;
