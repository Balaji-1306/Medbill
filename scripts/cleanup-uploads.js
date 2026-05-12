const fs = require("node:fs/promises");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const uploadsDir = path.join(dataDir, "uploads");

async function main() {
  const cases = JSON.parse(await fs.readFile(path.join(dataDir, "cases.json"), "utf8").catch(() => "[]"));
  const referenced = new Set(
    cases.flatMap((caseData) => caseData.documents || []).map((documentItem) => documentItem.storedName).filter(Boolean),
  );
  await fs.mkdir(uploadsDir, { recursive: true });
  const files = await fs.readdir(uploadsDir);
  const removed = [];
  for (const file of files) {
    if (referenced.has(file)) continue;
    await fs.unlink(path.join(uploadsDir, file));
    removed.push(file);
  }
  console.log(`Removed ${removed.length} orphan upload(s).`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
