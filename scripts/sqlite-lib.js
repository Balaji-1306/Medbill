const fs = require("node:fs");
const fsPromises = require("node:fs/promises");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const rootDir = path.resolve(__dirname, "..");
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(rootDir, "data");
const dbDir = path.join(rootDir, "db");
const dbPath = path.join(dataDir, "medbill.sqlite");
const bundledSqlitePath = path.join(rootDir, "tools", "sqlite", "sqlite3.exe");
const sqlitePath = process.env.SQLITE_PATH || (process.platform === "win32" ? bundledSqlitePath : "sqlite3");
const schemaPath = path.join(dbDir, "schema.sql");

function ensureSqlite() {
  if (path.isAbsolute(sqlitePath) && !fs.existsSync(sqlitePath)) {
    throw new Error("SQLite CLI not found. Run npm run sqlite -- --version to verify tools/sqlite/sqlite3.exe.");
  }
}

function runSql(args, input) {
  ensureSqlite();
  return execFileSync(sqlitePath, args, {
    cwd: rootDir,
    input,
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 64,
  });
}

function runSqlQuiet(args, input) {
  try {
    return runSql(args, input);
  } catch {
    return "";
  }
}

async function initDatabase() {
  await fsPromises.mkdir(dataDir, { recursive: true });
  const schema = await fsPromises.readFile(schemaPath, "utf8");
  runSql([dbPath], schema);
  runSqlQuiet([dbPath], "ALTER TABLE users ADD COLUMN must_change_password INTEGER DEFAULT 0;");
  runSqlQuiet([dbPath], "ALTER TABLE cases ADD COLUMN archived_at TEXT;");
}

function sqlValue(value) {
  if (value === undefined || value === null || value === "") return "NULL";
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlJson(value) {
  return sqlValue(JSON.stringify(value || null));
}

function insert(table, values) {
  const columns = Object.keys(values);
  const sql =
    `INSERT OR REPLACE INTO ${table} (${columns.join(", ")}) VALUES ` +
    `(${columns.map((column) => values[column]).join(", ")});`;
  runSql([dbPath], sql);
}

async function readJson(fileName, fallback = []) {
  try {
    return JSON.parse(await fsPromises.readFile(path.join(dataDir, fileName), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

function queryJson(sql) {
  const output = runSql(["-json", dbPath, sql]).trim();
  return output ? JSON.parse(output) : [];
}

module.exports = {
  dataDir,
  dbPath,
  initDatabase,
  insert,
  queryJson,
  readJson,
  runSql,
  runSqlQuiet,
  sqlJson,
  sqlValue,
};
