const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const rootDir = path.resolve(__dirname, "..");
const requiredFiles = ["server.js", "index.html", "script.js", "styles.css", "db/schema.sql", "Dockerfile", "render.yaml"];
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(rootDir, "data");
const checks = [];

function add(name, ok, detail) {
  checks.push({ name, ok, detail });
}

requiredFiles.forEach((file) => {
  add(`file:${file}`, fs.existsSync(path.join(rootDir, file)), `${file} must exist`);
});

add("node>=20", Number(process.versions.node.split(".")[0]) >= 20, `current ${process.version}`);
add("initial-admin-password", process.env.NODE_ENV !== "production" || Boolean(process.env.INITIAL_ADMIN_PASSWORD), "required in production");
add("data-dir-configured", Boolean(dataDir), dataDir);

try {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.accessSync(dataDir, fs.constants.W_OK);
  add("data-dir-writable", true, dataDir);
} catch (error) {
  add("data-dir-writable", false, error.message);
}

const syntax = spawnSync(process.execPath, ["--check", path.join(rootDir, "server.js")], { encoding: "utf8" });
add("server-syntax", syntax.status === 0, syntax.stderr || "server.js syntax ok");

const failed = checks.filter((check) => !check.ok);
checks.forEach((check) => {
  console.log(`${check.ok ? "OK" : "FAIL"} ${check.name} - ${check.detail}`);
});

if (failed.length) process.exit(1);
