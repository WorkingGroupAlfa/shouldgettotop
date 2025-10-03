/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: { locales: ['en','ru'], defaultLocale: 'en', localeDetection: false },
  images: { domains: ['images.unsplash.com'] },
}
module.exports = nextConfig
