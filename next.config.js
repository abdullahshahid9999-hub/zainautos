/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  outputFileTracingIncludes: { "/social-image": ["./public/images/logo-blue.png"] },
  async redirects() {
    return ["services", "enquiry", "emergency", "locations", "story", "gallery", "reviews"].map(
      (page) => ({ source: "/" + page, destination: "/ar/" + page, permanent: true })
    );
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
        ],
      },
    ];
  },
};

export default nextConfig;
