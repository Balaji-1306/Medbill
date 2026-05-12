const fs = require("node:fs/promises");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const backupDir = path.join(dataDir, "backups");
const files = ["cases.json", "users.json", "companies.json", "payer-rules.json", "contact-requests.json", "audit-log.json"];

async function readJson(file) {
  try {
    return JSON.parse(await fs.readFile(path.join(dataDir, file), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function main() {
  await fs.mkdir(backupDir, { recursive: true });
  const exportedAt = new Date().toISOString();
  const backup = { exportedAt, source: "script" };
  for (const file of files) {
    backup[file.replace(".json", "").replace(/-/g, "_")] = await readJson(file);
  }
  const fileName = `medbill-backup-${exportedAt.replace(/[:.]/g, "-")}.json`;
  await fs.writeFile(path.join(backupDir, fileName), JSON.stringify(backup, null, 2));
  console.log(`Created data/backups/${fileName}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
