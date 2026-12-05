
/** @type {import('next').NextConfig} */

const nextConfig = {
  allowedDevOrigins: ["192.168.0.110"],

  reactCompiler: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
