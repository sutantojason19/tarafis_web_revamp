/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,

  // ADDED: Allow images from AWS S3
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tarafis-web-images.s3.ap-southeast-3.amazonaws.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;