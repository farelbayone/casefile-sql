import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const targets = [
  ["node_modules/sql.js/dist/sql-wasm.wasm", "public/sql-wasm.wasm"],
  ["node_modules/sql.js/dist/sql-wasm-browser.wasm", "public/sql-wasm-browser.wasm"],
];

mkdirSync(resolve("public"), { recursive: true });

for (const [from, to] of targets) {
  const source = resolve(from);
  const target = resolve(to);
  try {
    copyFileSync(source, target);
    console.log(`sql.js WASM copied to ${to}`);
  } catch (error) {
    console.error(
      `Unable to copy ${from} to ${to}. Install dependencies and rerun the build.`,
      error.message
    );
    process.exitCode = 1;
  }
}