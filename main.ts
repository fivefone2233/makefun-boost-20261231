import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const posts: unknown = JSON.parse(readFileSync("POSTS.json", "utf8"));
if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error("POSTS.json must be an array of exactly 4 post URLs");
}
const pattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error("Invalid post URL: " + String(post));
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("Post URLs must be distinct");
}
const outDir = process.argv[2] ?? "out";
mkdirSync(outDir, { recursive: true });
copyFileSync("POSTS.json", join(outDir, "POSTS.json"));
console.log("Validated " + posts.length + " posts; copied POSTS.json to " + outDir + "/");
