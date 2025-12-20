/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*', // أي طلب يبدأ بـ api
        destination: 'http://127.0.0.1:8000/api/:path*', // يتم توجيهه للباك اند
      },
    ];
  },
}

export default nextConfig
