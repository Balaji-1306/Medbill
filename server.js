const http = require("node:http");
const fsSync = require("node:fs");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const {
  dbPath: sqliteDbPath,
  initDatabase,
  insert,
  queryJson,
  runSql,
  sqlJson,
  sqlValue,
} = require("./scripts/sqlite-lib");

const port = Number(process.env.PORT || 3000);
const rootDir = __dirname;
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(rootDir, "data");
const uploadsDir = path.join(dataDir, "uploads");
const publicFiles = new Set(["/", "/index.html", "/styles.css", "/script.js"]);
const sessionHours = Math.min(Math.max(Number(process.env.SESSION_HOURS || 12), 1), 24);
const maxUploadBytes = 8_000_000;
const allowedUploadExtensions = new Set([".pdf", ".png", ".jpg", ".jpeg", ".txt", ".csv"]);
const allowedUploadMimeTypes = new Set(["application/pdf", "image/png", "image/jpeg", "text/plain", "text/csv"]);
let dbReady = null;

loadEnvFile();

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }

    if (url.pathname.startsWith("/uploads/")) {
      await serveUpload(req, res, url.pathname);
      return;
    }

    await serveStatic(res, url.pathname);
  } catch (error) {
    sendJson(res, 500, { error: "Internal server error", detail: error.message });
  }
});

server.listen(port, () => {
  console.log(`MedBill AI running at http://localhost:${port}`);
});

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

function shutdown(signal) {
  console.log(`${signal} received, closing MedBill AI server`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 8000).unref();
}

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      app: "MedBill AI",
      aiEnabled: Boolean(process.env.OPENAI_API_KEY),
    });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/auth/login") {
    const body = await readJsonBody(req);
    const users = await readUsers();
    const user = users.find((item) => item.email.toLowerCase() === String(body.email || "").toLowerCase());
    if (user?.status === "Suspended") {
      sendJson(res, 403, { error: "User account is suspended" });
      return;
    }
    if (!user || !verifyPassword(String(body.password || ""), user.passwordHash)) {
      sendJson(res, 401, { error: "Invalid email or password" });
      return;
    }
    const safeUser = publicUser(user);
    const token = crypto.randomUUID();
    await createSession(token, safeUser);
    await appendAudit(safeUser, "login", "auth", safeUser.id, "User signed in");
    sendJson(res, 200, { user: safeUser, token });
    return;
  }

  const actor = await getAuthUser(req);
  if (!actor) {
    sendJson(res, 401, { error: "Authentication required" });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/auth/logout") {
    await revokeSession(req);
    await appendAudit(actor, "logout", "auth", actor.id, "User signed out");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/auth/change-password") {
    const body = await readJsonBody(req);
    const users = await readUsers();
    const index = users.findIndex((item) => item.id === actor.id);
    if (index === -1 || !verifyPassword(String(body.currentPassword || ""), users[index].passwordHash)) {
      sendJson(res, 400, { error: "Current password is incorrect" });
      return;
    }
    if (String(body.newPassword || "").length < 8) {
      sendJson(res, 400, { error: "New password must be at least 8 characters" });
      return;
    }
    users[index] = { ...users[index], passwordHash: hashPassword(body.newPassword), mustChangePassword: false, updatedAt: new Date().toISOString() };
    await writeUsers(users);
    await appendAudit(actor, "update", "password", actor.id, "Changed own password");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (actor.mustChangePassword) {
    sendJson(res, 403, { error: "Password change required before continuing" });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/cases") {
    const cases = await readCases();
    sendJson(res, 200, { cases: filterCasesForUser(cases, actor) });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/cases") {
    if (actor.role === "Auditor") {
      sendJson(res, 403, { error: "Auditors cannot create or edit cases" });
      return;
    }
    const body = await readJsonBody(req);
    const cases = await readCases();
    const input = body.case || body;
    const savedCase = normalizeCase({ ...input, owner: input.owner || actor.name, company: input.company || actor.company });
    const nextCases = [savedCase, ...cases.filter((item) => item.id !== savedCase.id)].slice(0, 100);
    await writeCases(nextCases);
    await appendAudit(actor, "create", "case", savedCase.id, `Created case ${savedCase.accountNumber || savedCase.id}`);
    sendJson(res, 201, { case: savedCase });
    return;
  }

  const caseMatch = url.pathname.match(/^\/api\/cases\/([^/]+)$/);
  if (caseMatch && req.method === "GET") {
    const cases = await readCases();
    const found = cases.find((item) => item.id === caseMatch[1]);
    sendJson(res, found && canAccessCase(found, actor) ? 200 : 404, found && canAccessCase(found, actor) ? { case: found } : { error: "Case not found" });
    return;
  }

  if (caseMatch && req.method === "PUT") {
    if (actor.role === "Auditor") {
      sendJson(res, 403, { error: "Auditors cannot create or edit cases" });
      return;
    }
    const body = await readJsonBody(req);
    const cases = await readCases();
    const index = cases.findIndex((item) => item.id === caseMatch[1]);
    if (index === -1 || !canAccessCase(cases[index], actor)) {
      sendJson(res, 404, { error: "Case not found" });
      return;
    }
    cases[index] = normalizeCase({ ...cases[index], ...(body.case || body), id: caseMatch[1] });
    await writeCases(cases);
    await appendAudit(actor, "update", "case", cases[index].id, `Updated case ${cases[index].accountNumber || cases[index].id}`);
    sendJson(res, 200, { case: cases[index] });
    return;
  }

  if (caseMatch && req.method === "DELETE") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can delete cases" });
      return;
    }
    const cases = await readCases();
    const found = cases.find((item) => item.id === caseMatch[1]);
    if (found && !canAccessCase(found, actor)) {
      sendJson(res, 404, { error: "Case not found" });
      return;
    }
    await writeCases(cases.filter((item) => item.id !== caseMatch[1]));
    await appendAudit(actor, "delete", "case", caseMatch[1], "Deleted case");
    sendJson(res, 200, { ok: true });
    return;
  }

  const caseArchiveMatch = url.pathname.match(/^\/api\/cases\/([^/]+)\/(archive|restore)$/);
  if (caseArchiveMatch && req.method === "POST") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can archive or restore cases" });
      return;
    }
    const cases = await readCases();
    const index = cases.findIndex((item) => item.id === caseArchiveMatch[1]);
    if (index === -1 || !canAccessCase(cases[index], actor)) {
      sendJson(res, 404, { error: "Case not found" });
      return;
    }
    const archive = caseArchiveMatch[2] === "archive";
    cases[index] = { ...cases[index], archivedAt: archive ? new Date().toISOString() : "", updatedAt: new Date().toISOString() };
    await writeCases(cases);
    await appendAudit(actor, archive ? "archive" : "restore", "case", cases[index].id, `${archive ? "Archived" : "Restored"} case ${cases[index].accountNumber || cases[index].id}`);
    sendJson(res, 200, { case: cases[index] });
    return;
  }

  const caseChildMatch = url.pathname.match(/^\/api\/cases\/([^/]+)\/(comments|documents)$/);
  if (caseChildMatch && req.method === "POST") {
    if (actor.role === "Auditor") {
      sendJson(res, 403, { error: "Auditors cannot change cases" });
      return;
    }
    const body = await readJsonBody(req);
    const cases = await readCases();
    const index = cases.findIndex((item) => item.id === caseChildMatch[1]);
    if (index === -1 || !canAccessCase(cases[index], actor)) {
      sendJson(res, 404, { error: "Case not found" });
      return;
    }
    const field = caseChildMatch[2];
    const item =
      field === "comments"
        ? normalizeComment(body.comment || body, actor)
        : normalizeDocument(body.document || body, actor);
    cases[index][field] = [item, ...(cases[index][field] || [])].slice(0, 100);
    cases[index].updatedAt = new Date().toISOString();
    await writeCases(cases);
    await appendAudit(actor, "create", field === "comments" ? "comment" : "document", item.id, `Added ${field.slice(0, -1)} to case ${cases[index].accountNumber || cases[index].id}`);
    sendJson(res, 201, { [field.slice(0, -1)]: item, case: cases[index] });
    return;
  }

  const uploadMatch = url.pathname.match(/^\/api\/cases\/([^/]+)\/upload$/);
  if (uploadMatch && req.method === "POST") {
    if (actor.role === "Auditor") {
      sendJson(res, 403, { error: "Auditors cannot upload documents" });
      return;
    }
    const body = await readJsonBody(req);
    const cases = await readCases();
    const index = cases.findIndex((item) => item.id === uploadMatch[1]);
    if (index === -1 || !canAccessCase(cases[index], actor)) {
      sendJson(res, 404, { error: "Case not found" });
      return;
    }
    let documentItem;
    try {
      documentItem = await saveUploadedDocument(body.document || body, actor);
    } catch (error) {
      sendJson(res, 400, { error: error.message || "Upload failed" });
      return;
    }
    cases[index].documents = [documentItem, ...(cases[index].documents || [])].slice(0, 100);
    cases[index].updatedAt = new Date().toISOString();
    await writeCases(cases);
    await appendAudit(actor, "create", "document", documentItem.id, `Uploaded document to case ${cases[index].accountNumber || cases[index].id}`);
    sendJson(res, 201, { document: documentItem, case: cases[index] });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/ai-review") {
    const body = await readJsonBody(req);
    const aiReview = await buildAiReview(body.case, body.result);
    sendJson(res, 200, aiReview);
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/users") {
    const users = await readUsers();
    const visibleUsers = hasRole(actor, ["Admin", "Manager", "Auditor"])
      ? users
      : users.filter((user) => !actor.company || user.company === actor.company);
    sendJson(res, 200, { users: visibleUsers.map(publicUser) });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/companies") {
    const companies = await readCompanies();
    sendJson(res, 200, { companies });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/companies") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can create companies" });
      return;
    }
    const body = await readJsonBody(req);
    const companies = await readCompanies();
    const company = normalizeCompany(body.company || body);
    const nextCompanies = [company, ...companies.filter((item) => item.id !== company.id)];
    await writeCompanies(nextCompanies);
    await appendAudit(actor, "create", "company", company.id, `Saved company ${company.name}`);
    sendJson(res, 201, { company });
    return;
  }

  const companyMatch = url.pathname.match(/^\/api\/companies\/([^/]+)$/);
  if (companyMatch && req.method === "PUT") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can update companies" });
      return;
    }
    const body = await readJsonBody(req);
    const companies = await readCompanies();
    const index = companies.findIndex((item) => item.id === companyMatch[1]);
    if (index === -1) {
      sendJson(res, 404, { error: "Company not found" });
      return;
    }
    companies[index] = normalizeCompany({ ...companies[index], ...(body.company || body), id: companyMatch[1] });
    await writeCompanies(companies);
    await appendAudit(actor, "update", "company", companies[index].id, `Updated company ${companies[index].name}`);
    sendJson(res, 200, { company: companies[index] });
    return;
  }

  if (companyMatch && req.method === "DELETE") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can delete companies" });
      return;
    }
    const companies = await readCompanies();
    await writeCompanies(companies.filter((item) => item.id !== companyMatch[1]));
    await appendAudit(actor, "delete", "company", companyMatch[1], "Deleted company");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/payer-rules") {
    const rules = await readPayerRules();
    sendJson(res, 200, { rules });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/payer-rules") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can create payer rules" });
      return;
    }
    const body = await readJsonBody(req);
    const rules = await readPayerRules();
    const rule = normalizePayerRule(body.rule || body);
    const nextRules = [rule, ...rules.filter((item) => item.id !== rule.id)];
    await writePayerRules(nextRules);
    await appendAudit(actor, "create", "payer-rule", rule.id, `Saved payer rule ${rule.payer}`);
    sendJson(res, 201, { rule });
    return;
  }

  const payerRuleMatch = url.pathname.match(/^\/api\/payer-rules\/([^/]+)$/);
  if (payerRuleMatch && req.method === "PUT") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can update payer rules" });
      return;
    }
    const body = await readJsonBody(req);
    const rules = await readPayerRules();
    const index = rules.findIndex((item) => item.id === payerRuleMatch[1]);
    if (index === -1) {
      sendJson(res, 404, { error: "Payer rule not found" });
      return;
    }
    rules[index] = normalizePayerRule({ ...rules[index], ...(body.rule || body), id: payerRuleMatch[1] });
    await writePayerRules(rules);
    await appendAudit(actor, "update", "payer-rule", rules[index].id, `Updated payer rule ${rules[index].payer}`);
    sendJson(res, 200, { rule: rules[index] });
    return;
  }

  if (payerRuleMatch && req.method === "DELETE") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can delete payer rules" });
      return;
    }
    const rules = await readPayerRules();
    await writePayerRules(rules.filter((item) => item.id !== payerRuleMatch[1]));
    await appendAudit(actor, "delete", "payer-rule", payerRuleMatch[1], "Deleted payer rule");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/users") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can create users" });
      return;
    }
    const body = await readJsonBody(req);
    const users = await readUsers();
    const input = body.user || body;
    const temporaryPassword = String(input.password || "").trim();
    if (!temporaryPassword) {
      sendJson(res, 400, { error: "Temporary password is required" });
      return;
    }
    if (temporaryPassword.length < 8) {
      sendJson(res, 400, { error: "Temporary password must be at least 8 characters" });
      return;
    }
    const nextUser = normalizeUser(input);
    if (users.some((item) => item.email.toLowerCase() === nextUser.email.toLowerCase() && item.id !== nextUser.id)) {
      sendJson(res, 409, { error: "A user with that email already exists" });
      return;
    }
    const nextUsers = [nextUser, ...users.filter((item) => item.id !== nextUser.id)];
    await writeUsers(nextUsers);
    await appendAudit(actor, "create", "user", nextUser.id, `Created user ${nextUser.email}`);
    sendJson(res, 201, { user: publicUser(nextUser) });
    return;
  }

  const userMatch = url.pathname.match(/^\/api\/users\/([^/]+)$/);
  if (userMatch && req.method === "PUT") {
    if (!hasRole(actor, ["Admin", "Manager"])) {
      sendJson(res, 403, { error: "Only admins and managers can update users" });
      return;
    }
    const body = await readJsonBody(req);
    const users = await readUsers();
    const index = users.findIndex((item) => item.id === userMatch[1]);
    if (index === -1) {
      sendJson(res, 404, { error: "User not found" });
      return;
    }
    users[index] = normalizeUser({ ...users[index], ...(body.user || body), id: userMatch[1] });
    await writeUsers(users);
    await appendAudit(actor, "update", "user", users[index].id, `Updated user ${users[index].email}`);
    sendJson(res, 200, { user: publicUser(users[index]) });
    return;
  }

  const resetPasswordMatch = url.pathname.match(/^\/api\/users\/([^/]+)\/reset-password$/);
  if (resetPasswordMatch && req.method === "POST") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can reset passwords" });
      return;
    }
    const body = await readJsonBody(req);
    const temporaryPassword = String(body.password || "");
    if (temporaryPassword.length < 8) {
      sendJson(res, 400, { error: "Temporary password must be at least 8 characters" });
      return;
    }
    const users = await readUsers();
    const index = users.findIndex((item) => item.id === resetPasswordMatch[1]);
    if (index === -1) {
      sendJson(res, 404, { error: "User not found" });
      return;
    }
    users[index] = { ...users[index], passwordHash: hashPassword(temporaryPassword), mustChangePassword: true, updatedAt: new Date().toISOString() };
    await writeUsers(users);
    await appendAudit(actor, "reset", "password", users[index].id, `Reset password for ${users[index].email}`);
    sendJson(res, 200, { user: publicUser(users[index]) });
    return;
  }

  if (userMatch && req.method === "DELETE") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can delete users" });
      return;
    }
    const users = await readUsers();
    await writeUsers(users.filter((item) => item.id !== userMatch[1]));
    await appendAudit(actor, "delete", "user", userMatch[1], "Deleted user");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/contact") {
    const requests = await readContacts();
    sendJson(res, 200, { requests });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    const body = await readJsonBody(req);
    const requests = await readContacts();
    const input = body.request || body;
    const request = normalizeContact({ ...input, name: input.name || actor.name, email: input.email || actor.email });
    await writeContacts([request, ...requests].slice(0, 250));
    await appendAudit(actor, "create", "contact", request.id, `Created support request ${request.issueType}`);
    sendJson(res, 201, { request });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/audit") {
    if (!hasRole(actor, ["Admin", "Manager", "Auditor"])) {
      sendJson(res, 403, { error: "Only admins, managers, and auditors can view audit events" });
      return;
    }
    const events = await readAudit();
    sendJson(res, 200, { events: events.slice(0, 100) });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/admin/export") {
    if (!hasRole(actor, ["Admin", "Manager", "Auditor"])) {
      sendJson(res, 403, { error: "Only admins, managers, and auditors can export data" });
      return;
    }
    sendJson(res, 200, await buildDataExport(actor));
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/admin/backup") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can create backups" });
      return;
    }
    const backup = await writeBackup(actor);
    await appendAudit(actor, "create", "backup", backup.fileName, "Created data backup");
    sendJson(res, 201, backup);
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/admin/cleanup-uploads") {
    if (!hasRole(actor, ["Admin"])) {
      sendJson(res, 403, { error: "Only admins can clean uploads" });
      return;
    }
    const result = await cleanupOrphanUploads();
    await appendAudit(actor, "cleanup", "uploads", "data/uploads", `Removed ${result.removed.length} orphan upload(s)`);
    sendJson(res, 200, result);
    return;
  }

  sendJson(res, 404, { error: "Route not found" });
}

async function serveStatic(res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  if (!publicFiles.has(safePath)) {
    sendText(res, 404, "Not found");
    return;
  }

  const filePath = path.join(rootDir, safePath);
  const content = await fs.readFile(filePath);
  res.writeHead(200, {
    "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
    ...securityHeaders(),
  });
  res.end(content);
}

async function serveUpload(req, res, pathname) {
  const actor = await getAuthUser(req);
  if (!actor) {
    sendJson(res, 401, { error: "Authentication required" });
    return;
  }
  const fileName = path.basename(pathname);
  const cases = await readCases();
  const canReadDocument = cases.some(
    (caseData) =>
      canAccessCase(caseData, actor) &&
      (caseData.documents || []).some((documentItem) => documentItem.storedName === fileName),
  );
  if (!canReadDocument) {
    sendText(res, 404, "Not found");
    return;
  }
  const filePath = path.join(uploadsDir, fileName);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(uploadsDir))) {
    sendText(res, 404, "Not found");
    return;
  }
  try {
    const content = await fs.readFile(resolved);
    res.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(resolved)] || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${fileName.replace(/"/g, "")}"`,
      ...securityHeaders(),
    });
    res.end(content);
  } catch (error) {
    if (error.code === "ENOENT") {
      sendText(res, 404, "Not found");
      return;
    }
    throw error;
  }
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
    if (Buffer.concat(chunks).length > 2_000_000) {
      throw new Error("Request body too large");
    }
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function ensureDatabase() {
  if (!dbReady) dbReady = initDatabase();
  await dbReady;
}

function parseStoredJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

async function readCases() {
  await ensureDatabase();
  const comments = queryJson("SELECT * FROM case_comments ORDER BY created_at DESC;");
  const documents = queryJson("SELECT * FROM case_documents ORDER BY created_at DESC;");
  return queryJson("SELECT * FROM cases ORDER BY saved_at DESC;").map((row) => ({
    id: row.id,
    accountNumber: row.account_number || "",
    reviewType: row.review_type || "denial",
    workStatus: row.work_status || "New",
    owner: row.owner || "",
    company: row.company || "Corporate",
    assignedTo: row.assigned_to || "",
    priority: row.priority || "Normal",
    dueDate: row.due_date || "",
    serviceDate: row.service_date || "",
    payer: row.payer || "",
    claimAmount: row.claim_amount ?? "",
    placeOfService: row.place_of_service || "",
    filingDeadline: row.filing_deadline || "",
    procedureCodes: row.procedure_codes || "",
    diagnosisCodes: row.diagnosis_codes || "",
    denialReason: row.denial_reason || "",
    caseNotes: row.case_notes || "",
    rawDocument: row.raw_document || "",
    risk: row.risk,
    route: row.route || "",
    disposition: parseStoredJson(row.disposition_json, {}),
    serviceLines: parseStoredJson(row.service_lines_json, []),
    timeline: parseStoredJson(row.timeline_json, []),
    archivedAt: row.archived_at || "",
    comments: comments
      .filter((comment) => comment.case_id === row.id)
      .map((comment) => ({
        id: comment.id,
        text: comment.text,
        authorName: comment.author_name,
        authorEmail: comment.author_email,
        createdAt: comment.created_at,
      })),
    documents: documents
      .filter((documentItem) => documentItem.case_id === row.id)
      .map((documentItem) => ({
        id: documentItem.id,
        type: documentItem.type,
        fileName: documentItem.file_name,
        fileType: documentItem.file_type,
        fileSize: documentItem.file_size,
        storedName: documentItem.stored_name,
        url: documentItem.url,
        notes: documentItem.notes,
        uploadedBy: documentItem.uploaded_by,
        uploadedByEmail: documentItem.uploaded_by_email,
        createdAt: documentItem.created_at,
      })),
    savedAt: row.saved_at,
    updatedAt: row.updated_at,
  }));
}

async function writeCases(cases) {
  await ensureDatabase();
  runSql(
    [sqliteDbPath],
    [
      "PRAGMA foreign_keys = OFF;",
      "DELETE FROM case_documents;",
      "DELETE FROM case_comments;",
      "DELETE FROM cases;",
      "PRAGMA foreign_keys = ON;",
    ].join("\n"),
  );
  cases.forEach((caseData) => writeCaseRows(caseData));
}

async function readUsers() {
  await ensureDatabase();
  let users = queryJson("SELECT * FROM users ORDER BY created_at ASC;").map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    team: row.team,
    company: row.company || "Corporate",
    status: row.status,
    passwordHash: row.password_hash,
    mustChangePassword: Boolean(row.must_change_password),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
  if (!users.length) {
    if (process.env.NODE_ENV === "production" && !process.env.INITIAL_ADMIN_PASSWORD) {
      throw new Error("INITIAL_ADMIN_PASSWORD is required when bootstrapping production users");
    }
    users = [
      normalizeUser({
        name: "Admin User",
        email: process.env.INITIAL_ADMIN_EMAIL || "admin@medbill.local",
        role: "Admin",
        team: "Operations",
        company: "Corporate",
        status: "Active",
        mustChangePassword: true,
        password: process.env.INITIAL_ADMIN_PASSWORD || "admin123",
      }),
    ];
    if (process.env.NODE_ENV !== "production") {
      users.push(
        normalizeUser({
          name: "Billing Specialist",
          email: "billing@medbill.local",
          role: "Billing User",
          team: "Denials",
          company: "Corporate",
          status: "Active",
          mustChangePassword: true,
          password: "billing123",
        }),
      );
    }
    await writeUsers(users);
  }
  return users;
}

async function writeUsers(users) {
  await ensureDatabase();
  runSql([sqliteDbPath], "DELETE FROM users;");
  users.forEach((user) => {
    insert("users", {
      id: sqlValue(user.id),
      name: sqlValue(user.name),
      email: sqlValue(user.email),
      role: sqlValue(user.role),
      team: sqlValue(user.team),
      company: sqlValue(user.company || "Corporate"),
      status: sqlValue(user.status || "Active"),
      password_hash: sqlValue(user.passwordHash),
      must_change_password: sqlValue(user.mustChangePassword ? 1 : 0),
      created_at: sqlValue(user.createdAt),
      updated_at: sqlValue(user.updatedAt),
    });
  });
}

async function readContacts() {
  await ensureDatabase();
  return queryJson("SELECT * FROM contact_requests ORDER BY created_at DESC;").map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    issueType: row.issue_type,
    caseId: row.case_id,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

async function writeContacts(requests) {
  await ensureDatabase();
  runSql([sqliteDbPath], "DELETE FROM contact_requests;");
  requests.forEach((request) => {
    insert("contact_requests", {
      id: sqlValue(request.id),
      name: sqlValue(request.name),
      email: sqlValue(request.email),
      issue_type: sqlValue(request.issueType),
      case_id: sqlValue(request.caseId),
      message: sqlValue(request.message),
      status: sqlValue(request.status || "New"),
      created_at: sqlValue(request.createdAt),
      updated_at: sqlValue(request.updatedAt),
    });
  });
}

async function readCompanies() {
  await ensureDatabase();
  let companies = queryJson("SELECT * FROM companies ORDER BY name ASC;").map((row) => ({
    id: row.id,
    name: row.name,
    contact: row.contact,
    email: row.email,
    phone: row.phone,
    team: row.team,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
  if (!companies.length) {
    companies = [normalizeCompany({ name: "Corporate", contact: "Admin User", team: "Operations", status: "Active" })];
    await writeCompanies(companies);
  }
  return companies;
}

async function readPayerRules() {
  await ensureDatabase();
  return queryJson("SELECT * FROM payer_rules ORDER BY payer ASC;").map((row) => ({
    id: row.id,
    payer: row.payer,
    timelyFilingDays: row.timely_filing_days,
    appealMethod: row.appeal_method,
    portalUrl: row.portal_url,
    requiredDocuments: row.required_documents,
    denialCodes: row.denial_codes,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

async function writePayerRules(rules) {
  await ensureDatabase();
  runSql([sqliteDbPath], "DELETE FROM payer_rules;");
  rules.forEach((rule) => {
    insert("payer_rules", {
      id: sqlValue(rule.id),
      payer: sqlValue(rule.payer),
      timely_filing_days: sqlValue(rule.timelyFilingDays),
      appeal_method: sqlValue(rule.appealMethod),
      portal_url: sqlValue(rule.portalUrl),
      required_documents: sqlValue(rule.requiredDocuments),
      denial_codes: sqlValue(rule.denialCodes),
      notes: sqlValue(rule.notes),
      status: sqlValue(rule.status || "Active"),
      created_at: sqlValue(rule.createdAt),
      updated_at: sqlValue(rule.updatedAt),
    });
  });
}

async function buildDataExport(actor) {
  const [cases, users, contacts, audit, companies, payerRules] = await Promise.all([
    readCases(),
    readUsers(),
    readContacts(),
    readAudit(),
    readCompanies(),
    readPayerRules(),
  ]);
  return {
    exportedAt: new Date().toISOString(),
    exportedBy: publicUser(actor),
    cases: filterCasesForUser(cases, actor),
    users: users.map(publicUser),
    contacts,
    audit,
    companies,
    payerRules,
  };
}

async function writeBackup(actor) {
  const backupDir = path.join(dataDir, "backups");
  await fs.mkdir(backupDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const fileName = `medbill-backup-${stamp}.json`;
  const filePath = path.join(backupDir, fileName);
  const backup = await buildDataExport(actor);
  await fs.writeFile(filePath, JSON.stringify(backup, null, 2));
  return { ok: true, fileName, path: path.relative(rootDir, filePath), createdAt: backup.exportedAt };
}

async function cleanupOrphanUploads() {
  await fs.mkdir(uploadsDir, { recursive: true });
  const cases = await readCases();
  const referenced = new Set(
    cases.flatMap((caseData) => caseData.documents || []).map((documentItem) => documentItem.storedName).filter(Boolean),
  );
  const files = await fs.readdir(uploadsDir).catch(() => []);
  const removed = [];
  for (const file of files) {
    if (referenced.has(file)) continue;
    const fullPath = path.join(uploadsDir, file);
    const resolved = path.resolve(fullPath);
    if (!resolved.startsWith(path.resolve(uploadsDir))) continue;
    await fs.unlink(resolved);
    removed.push(file);
  }
  return { ok: true, removed, kept: files.length - removed.length };
}

async function writeCompanies(companies) {
  await ensureDatabase();
  runSql([sqliteDbPath], "DELETE FROM companies;");
  companies.forEach((company) => {
    insert("companies", {
      id: sqlValue(company.id),
      name: sqlValue(company.name),
      contact: sqlValue(company.contact),
      email: sqlValue(company.email),
      phone: sqlValue(company.phone),
      team: sqlValue(company.team),
      status: sqlValue(company.status || "Active"),
      created_at: sqlValue(company.createdAt),
      updated_at: sqlValue(company.updatedAt),
    });
  });
}

async function readAudit() {
  await ensureDatabase();
  return queryJson("SELECT * FROM audit_log ORDER BY at DESC;").map((row) => ({
    id: row.id,
    at: row.at,
    actorId: row.actor_id,
    actorName: row.actor_name,
    actorEmail: row.actor_email,
    actorRole: row.actor_role,
    company: row.company,
    action: row.action,
    targetType: row.target_type,
    targetId: row.target_id,
    detail: row.detail,
  }));
}

async function appendAudit(actor, action, targetType, targetId, detail) {
  await ensureDatabase();
  const event = {
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    actorId: actor.id,
    actorName: actor.name,
    actorEmail: actor.email,
    actorRole: actor.role,
    company: actor.company || "Corporate",
    action,
    targetType,
    targetId,
    detail,
  };
  insert("audit_log", {
    id: sqlValue(event.id),
    at: sqlValue(event.at),
    actor_id: sqlValue(event.actorId),
    actor_name: sqlValue(event.actorName),
    actor_email: sqlValue(event.actorEmail),
    actor_role: sqlValue(event.actorRole),
    company: sqlValue(event.company),
    action: sqlValue(event.action),
    target_type: sqlValue(event.targetType),
    target_id: sqlValue(event.targetId),
    detail: sqlValue(event.detail),
  });
}

async function getAuthUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const tokenHash = hashToken(token);
  const now = new Date().toISOString();
  const sessions = queryJson(
    `SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id ` +
      `WHERE sessions.token_hash = ${sqlValue(tokenHash)} AND sessions.revoked_at IS NULL AND sessions.expires_at > ${sqlValue(now)} LIMIT 1;`,
  );
  const sessionUser = sessions[0];
  if (!sessionUser) return null;
  const users = await readUsers();
  const user = users.find((item) => item.id === sessionUser.id && item.status !== "Suspended");
  return user ? publicUser(user) : null;
}

async function createSession(token, user) {
  await ensureDatabase();
  const now = new Date();
  const expires = new Date(now.getTime() + 1000 * 60 * 60 * 12);
  insert("sessions", {
    id: sqlValue(crypto.randomUUID()),
    user_id: sqlValue(user.id),
    token_hash: sqlValue(hashToken(token)),
    created_at: sqlValue(now.toISOString()),
    expires_at: sqlValue(expires.toISOString()),
    revoked_at: "NULL",
  });
}

async function revokeSession(req) {
  await ensureDatabase();
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return;
  runSql(
    [sqliteDbPath],
    `UPDATE sessions SET revoked_at = ${sqlValue(new Date().toISOString())} WHERE token_hash = ${sqlValue(hashToken(token))};`,
  );
}

function hashToken(token) {
  return crypto.createHash("sha256").update(String(token || "")).digest("hex");
}

function hasRole(user, roles) {
  return roles.includes(user.role);
}

function filterCasesForUser(cases, user) {
  return cases.filter((caseData) => canAccessCase(caseData, user));
}

function canAccessCase(caseData, user) {
  if (hasRole(user, ["Admin", "Manager", "Auditor"])) return true;
  const assigned = caseData.assignedTo && caseData.assignedTo === user.email;
  const owned = caseData.owner && caseData.owner === user.name;
  const sameCompany = !caseData.company || !user.company || caseData.company === user.company;
  return assigned || owned || sameCompany;
}

function writeCaseRows(caseData) {
  insert("cases", {
    id: sqlValue(caseData.id),
    account_number: sqlValue(caseData.accountNumber),
    review_type: sqlValue(caseData.reviewType),
    work_status: sqlValue(caseData.workStatus),
    owner: sqlValue(caseData.owner),
    company: sqlValue(caseData.company || "Corporate"),
    assigned_to: sqlValue(caseData.assignedTo),
    priority: sqlValue(caseData.priority || "Normal"),
    due_date: sqlValue(caseData.dueDate),
    service_date: sqlValue(caseData.serviceDate),
    payer: sqlValue(caseData.payer),
    claim_amount: sqlValue(Number(caseData.claimAmount) || null),
    place_of_service: sqlValue(caseData.placeOfService),
    filing_deadline: sqlValue(caseData.filingDeadline),
    procedure_codes: sqlValue(caseData.procedureCodes),
    diagnosis_codes: sqlValue(caseData.diagnosisCodes),
    denial_reason: sqlValue(caseData.denialReason),
    case_notes: sqlValue(caseData.caseNotes),
    raw_document: sqlValue(caseData.rawDocument),
    risk: sqlValue(Number(caseData.risk) || null),
    route: sqlValue(caseData.route),
    disposition_json: sqlJson(caseData.disposition || {}),
    service_lines_json: sqlJson(caseData.serviceLines || []),
    timeline_json: sqlJson(caseData.timeline || []),
    archived_at: sqlValue(caseData.archivedAt),
    saved_at: sqlValue(caseData.savedAt),
    updated_at: sqlValue(caseData.updatedAt),
  });

  (caseData.comments || []).forEach((comment) => {
    insert("case_comments", {
      id: sqlValue(comment.id),
      case_id: sqlValue(caseData.id),
      text: sqlValue(comment.text),
      author_name: sqlValue(comment.authorName),
      author_email: sqlValue(comment.authorEmail),
      created_at: sqlValue(comment.createdAt),
    });
  });

  (caseData.documents || []).forEach((documentItem) => {
    insert("case_documents", {
      id: sqlValue(documentItem.id),
      case_id: sqlValue(caseData.id),
      type: sqlValue(documentItem.type),
      file_name: sqlValue(documentItem.fileName),
      file_type: sqlValue(documentItem.fileType),
      file_size: sqlValue(Number(documentItem.fileSize) || 0),
      stored_name: sqlValue(documentItem.storedName),
      url: sqlValue(documentItem.url),
      notes: sqlValue(documentItem.notes),
      uploaded_by: sqlValue(documentItem.uploadedBy),
      uploaded_by_email: sqlValue(documentItem.uploadedByEmail),
      created_at: sqlValue(documentItem.createdAt),
    });
  });
}

function normalizeCase(input) {
  const now = new Date().toISOString();
  return {
    ...input,
    id: input.id || crypto.randomUUID(),
    company: input.company || "Corporate",
    assignedTo: input.assignedTo || "",
    priority: input.priority || "Normal",
    dueDate: input.dueDate || "",
    comments: input.comments || [],
    documents: input.documents || [],
    archivedAt: input.archivedAt || "",
    savedAt: input.savedAt || now,
    updatedAt: now,
  };
}

function normalizeComment(input, actor) {
  return {
    id: input.id || crypto.randomUUID(),
    text: String(input.text || "").trim(),
    authorName: actor.name,
    authorEmail: actor.email,
    createdAt: input.createdAt || new Date().toISOString(),
  };
}

function normalizeDocument(input, actor) {
  return {
    id: input.id || crypto.randomUUID(),
    type: input.type || "Other",
    fileName: String(input.fileName || "Document").trim(),
    fileType: String(input.fileType || "").trim(),
    fileSize: Number(input.fileSize || 0),
    storedName: input.storedName || "",
    url: input.url || "",
    notes: String(input.notes || "").trim(),
    uploadedBy: actor.name,
    uploadedByEmail: actor.email,
    createdAt: input.createdAt || new Date().toISOString(),
  };
}

async function saveUploadedDocument(input, actor) {
  const id = input.id || crypto.randomUUID();
  const originalName = String(input.fileName || "document.bin").trim();
  const extension = path.extname(originalName).toLowerCase().slice(0, 12);
  const fileType = String(input.fileType || "").toLowerCase();
  if (!allowedUploadExtensions.has(extension) || (fileType && !allowedUploadMimeTypes.has(fileType))) {
    throw new Error("Uploaded document type is not allowed");
  }
  const storedName = `${id}${extension}`;
  const base64 = String(input.contentBase64 || "").replace(/^data:[^,]+,/, "");
  if (!base64) throw new Error("Uploaded document content is required");
  const buffer = Buffer.from(base64, "base64");
  if (buffer.length > maxUploadBytes) throw new Error("Uploaded document is too large");
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, storedName), buffer);
  return normalizeDocument(
    {
      ...input,
      id,
      fileName: originalName,
      fileSize: buffer.length,
      storedName,
      url: `/uploads/${storedName}`,
    },
    actor,
  );
}

function normalizeCompany(input) {
  const now = new Date().toISOString();
  return {
    id: input.id || crypto.randomUUID(),
    name: String(input.name || "New company").trim(),
    contact: String(input.contact || "").trim(),
    email: String(input.email || "").trim(),
    phone: String(input.phone || "").trim(),
    team: String(input.team || "").trim(),
    status: input.status || "Active",
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

function normalizePayerRule(input) {
  const now = new Date().toISOString();
  return {
    id: input.id || crypto.randomUUID(),
    payer: String(input.payer || "New payer").trim(),
    timelyFilingDays: String(input.timelyFilingDays || "").trim(),
    appealMethod: input.appealMethod || "Payer portal",
    portalUrl: String(input.portalUrl || "").trim(),
    requiredDocuments: String(input.requiredDocuments || "").trim(),
    denialCodes: String(input.denialCodes || "").trim(),
    notes: String(input.notes || "").trim(),
    status: input.status || "Active",
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

function normalizeUser(input) {
  const now = new Date().toISOString();
  if (!input.password && !input.passwordHash) {
    throw new Error("Password hash or temporary password is required");
  }
  const passwordHash = input.password ? hashPassword(input.password) : input.passwordHash;
  return {
    id: input.id || crypto.randomUUID(),
    name: String(input.name || "New user").trim(),
    email: String(input.email || "").trim(),
    role: input.role || "Billing User",
    team: input.team || "Denials",
    company: input.company || "Corporate",
    status: input.status || "Active",
    mustChangePassword: Boolean(input.mustChangePassword),
    passwordHash,
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

function publicUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function normalizeContact(input) {
  const now = new Date().toISOString();
  return {
    id: input.id || crypto.randomUUID(),
    name: String(input.name || "").trim(),
    email: String(input.email || "").trim(),
    issueType: input.issueType || "General question",
    caseId: String(input.caseId || "").trim(),
    message: String(input.message || "").trim(),
    status: input.status || "New",
    createdAt: input.createdAt || now,
    updatedAt: now,
  };
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 120000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, expected] = String(stored || "").split(":");
  if (!salt || !expected) return false;
  const actual = crypto.pbkdf2Sync(password, salt, 120000, 32, "sha256").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
}

async function buildAiReview(caseData = {}, result = {}) {
  const fallback = {
    aiEnabled: false,
    summary: "AI review is not configured. Set OPENAI_API_KEY to enable model-backed billing review.",
    structured: {
      denial_category: result.route || "General billing review",
      risk_score: result.risk || null,
      recommended_actions: result.actions || [],
      human_review_warnings: ["Human billing review is required before submission or closure."],
    },
  };

  if (!process.env.OPENAI_API_KEY) return fallback;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
      instructions:
        "You are a corporate medical billing, coding, RCM, denial, authorization, eligibility, payment posting, underpayment, patient AR, and credentialing workflow assistant. Return concise JSON only. Do not provide medical, legal, or payer-policy advice. Use only supplied facts.",
      input: JSON.stringify({ case: caseData, prototypeResult: result }),
      text: {
        format: {
          type: "json_schema",
          name: "medbill_review",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              denial_category: { type: "string" },
              risk_score: { type: "number" },
              likely_root_causes: { type: "array", items: { type: "string" } },
              missing_information: { type: "array", items: { type: "string" } },
              recommended_actions: { type: "array", items: { type: "string" } },
              appeal_points: { type: "array", items: { type: "string" } },
              human_review_warnings: { type: "array", items: { type: "string" } },
            },
            required: [
              "denial_category",
              "risk_score",
              "likely_root_causes",
              "missing_information",
              "recommended_actions",
              "appeal_points",
              "human_review_warnings",
            ],
          },
          strict: true,
        },
      },
      store: false,
    }),
  });

  if (!response.ok) {
    return {
      ...fallback,
      summary: "AI request failed; using local framework fallback.",
      error: await response.text(),
    };
  }

  const data = await response.json();
  const text = data.output_text || data.output?.flatMap((item) => item.content || []).find((item) => item.text)?.text;
  return {
    aiEnabled: true,
    summary: "AI review completed.",
    structured: text ? JSON.parse(text) : fallback.structured,
  };
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    ...securityHeaders(),
  });
  res.end(JSON.stringify(payload));
}

function sendText(res, status, text) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    ...securityHeaders(),
  });
  res.end(text);
}

function securityHeaders() {
  return {
    "Content-Security-Policy": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Referrer-Policy": "no-referrer",
  };
}

function loadEnvFile() {
  try {
    const raw = fsSync.readFileSync(path.join(rootDir, ".env"), "utf8");
    raw.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const index = trimmed.indexOf("=");
      if (index === -1) return;
      const key = trimmed.slice(0, index).trim();
      const value = trimmed.slice(index + 1).trim();
      if (key && !process.env[key]) process.env[key] = value;
    });
  } catch {
    // .env is optional in hosted environments.
  }
}
