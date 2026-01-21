import path from 'path';
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    experimental: {
        externalDir: true
    },
    webpack: (config)=>{ 
        config.resolve.alias['addons'] = path.resolve('/addons') 
        return config;
    }
};

export default nextConfig;
