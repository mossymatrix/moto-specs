import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { validateDataset } from "./lib/validate-data.mjs";

const read = path => JSON.parse(readFileSync(path, "utf8"));
const args = process.argv.slice(2);
const publish = args.includes("--publish");
const files = args.filter(arg => !arg.startsWith("--"));
try {
  if (args.some(arg => arg.startsWith("--") && arg !== "--publish") || files.length !== 1) {
    throw new Error("Usage: npm run validate:data -- <dataset.json> [--publish]");
  }
  const schema = read(new URL("../src/data/bike.schema.json", import.meta.url));
  const categories = read(new URL("../src/data/categories.json", import.meta.url));
  const records = read(resolve(files[0]));
  const errors = validateDataset(records, schema, categories, { publish });
  if (errors.length) {
    console.error("Validation failed (" + errors.length + " issues):\n" + errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Validation passed: " + records.length + " records (" + (publish ? "publication" : "draft allowed") + ").");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
