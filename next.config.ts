import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  // Корневой layout лежит в app/[lang], поэтому общей странице 404 нужен отдельный файл
  experimental: { globalNotFound: true },
};
export default config;
