import {existsSync, readFileSync} from "node:fs";
const read = name => JSON.parse(readFileSync("src/data/"+name+".json","utf8"));
const photos = read("demo-photos");
const records = read("bikes.verified");
if (records.length !== 18 || records.some(({slug}) => {
  const photo = photos[slug];
  return !photo || !existsSync("public/bikes/"+photo.file) || !photo.source.startsWith("https://");
})) throw Error("Incomplete portfolio catalog");
const config = {output: "export", trailingSlash: true, basePath: process.env.NEXT_PUBLIC_BASE_PATH || ""};
export default config;
