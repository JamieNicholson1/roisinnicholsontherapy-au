/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "roisinnicholsontherapy.com.au" }],
        destination: "https://www.roisinnicholsontherapy.com.au/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
