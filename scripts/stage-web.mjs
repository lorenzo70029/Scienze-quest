import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "dist");
const appFiles = [
  "index.html",
  "curriculum.js",
  "modello-app-scolastica.md",
  "manifest.json",
  "sw.js",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
];

await mkdir(output, { recursive: true });

for (const file of appFiles) {
  await copyFile(resolve(root, file), resolve(output, file));
}
