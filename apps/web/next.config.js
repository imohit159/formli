/** @param {string | undefined} apiUrl */
function getApiOrigin(apiUrl) {
  const base = apiUrl?.trim() || "http://localhost:8000";
  return base.replace(/\/trpc\/?$/, "");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const origin = getApiOrigin(process.env.NEXT_PUBLIC_API_URL);

    return [
      {
        source: "/trpc/:path*",
        destination: `${origin}/trpc/:path*`,
      },
      {
        source: "/auth/:path*",
        destination: `${origin}/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;
