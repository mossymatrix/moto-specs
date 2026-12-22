import {existsSync, readFileSync} from "node:fs";
const read = name => JSON.parse(readFileSync("src/data/"+name+".json","utf8"));
const photos = read("demo-photos");
const records = read("bikes.verified");
if (records.length !== 18 || records.some(({slug}) => {
  const photo = photos[slug];
  return !photo || !existsSync("public/bikes/"+photo.file) || !photo.source.startsWith("https://");
})) throw Error("Incomplete portfolio catalog");
// Keep the existing Pages export as the default. The server experiment has
// its own build directory so it cannot overwrite a verified static build.
const mode = process.env.MOTO_RENDER_MODE || "static";
if (!["static", "server"].includes(mode)) throw Error("Invalid MOTO_RENDER_MODE (use static or server)");
const config = {
  ...(mode === "server" ? {distDir: ".next-server"} : {output: "export"}),
  env: {MOTO_RENDER_MODE: mode},
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};
export default config;
