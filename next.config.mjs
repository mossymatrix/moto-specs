/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.MOTO_EXPORT === "1" ? { output: "export" } : {}),
};

export default nextConfig;
