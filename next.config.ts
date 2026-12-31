import type { NextConfig } from "next";

// Without these values the build hangs on the home page and stops minutes later
// with an unclear "took more than 60 seconds" error. Check them first instead.
const requiredEnv = ["BACKEND_API_URL", "JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"];
const missingEnv = requiredEnv.filter((name) => !process.env[name]?.trim());

if (missingEnv.length > 0) {
  throw new Error(`Missing environment variables: ${missingEnv.join(", ")}`);
}

if (!/^https?:\/\/\S+[^\s/]$/.test(process.env.BACKEND_API_URL!)) {
  throw new Error(
    'BACKEND_API_URL must start with http(s):// and must not end with a space or "/"',
  );
}

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  images : {
    remotePatterns:[
      {
        hostname: "static.vecteezy.com"
      },
      {
        hostname: "example.com"
      }
    ]
  },
  partialPrefetching: true,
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
