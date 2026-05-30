/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Oculta el indicador flotante de desarrollo de Next (se superpone con la barra inferior en móvil).
  devIndicators: false,
  // El service worker y el manifest se sirven como archivos estaticos desde /public.
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
