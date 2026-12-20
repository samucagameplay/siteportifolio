import type { NextConfig } from "next";

const emDesenvolvimento = process.env.NODE_ENV === "development";

// O que o navegador pode carregar nesta página. Se um dia você usar outro
// serviço (vídeo, mapa, contador), libere o endereço dele aqui.
const politica = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://cloud.umami.is${emDesenvolvimento ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' https://*.umami.is https://*.umami.dev${emDesenvolvimento ? " ws:" : ""}`,
  "form-action 'self' https://wa.me https://api.whatsapp.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: politica },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
