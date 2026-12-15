import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

if (process.env.MOTO_PRIVATE_REVIEW !== "1" && existsSync("public/review-bikes")) {
  throw Error("Remove the review-bikes directory before building outside private review.");
}

// A private review build can show placeholders. Public static exports require the full catalog.
if (process.env.MOTO_EXPORT === "1" && process.env.MOTO_PRIVATE_REVIEW !== "1") {
  execFileSync(process.execPath, ["scripts/check-photos.mjs"], { stdio: "inherit" });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.MOTO_EXPORT === "1" ? { output: "export" } : {}),
};

export default nextConfig;
