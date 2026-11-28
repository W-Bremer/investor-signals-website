/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Issue 03 was first published under this slug before being retitled.
      {
        source: "/blog/the-worst-time-to-pitch-is-january",
        destination: "/blog/investors-never-stop-looking",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
