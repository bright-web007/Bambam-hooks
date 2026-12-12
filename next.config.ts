import type { NextConfig } from "next";
const nextConfig: NextConfig = { output: process.env.EXPORT ? "export" : undefined }; // export is only for the preview
export default nextConfig;
