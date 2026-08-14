/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    reactStrictMode: true,
    generateEtags: false,
    trailingSlash: true,
    images: {
        unoptimized: true
    }
};

export default nextConfig;
