import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexPath = path.join(distDir, "index.html");

if (fs.existsSync(indexPath)) {
  // Ensure GitHub Pages serves static assets cleanly without Jekyll filtering
  fs.writeFileSync(path.join(distDir, ".nojekyll"), "");
  // SPA fallback route mirroring index.html
  fs.copyFileSync(indexPath, path.join(distDir, "404.html"));
  console.log("Prepared dist/.nojekyll and dist/404.html for GitHub Pages.");
} else {
  throw new Error("dist/index.html not found. Run vite build first.");
}
