/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Old Issue 03 URL, removed in Nov 2026 when the post moved.
      {
        source: "/blog/the-worst-time-to-pitch-is-january",
        destination: "/blog/investors-never-stop-looking",
        statusCode: 301,
      },
      // Old capitalised case-studies URL still listed in some search results.
      {
        source: "/CaseStudies",
        destination: "/case-studies",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
