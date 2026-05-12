const fs = require("node:fs/promises");
const path = require("node:path");
const { dataDir, dbPath, queryJson } = require("./sqlite-lib");

function parseJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

async function writeJson(fileName, data) {
  await fs.writeFile(path.join(dataDir, fileName), JSON.stringify(data, null, 2));
}

async function main() {
  const comments = queryJson("SELECT * FROM case_comments ORDER BY created_at DESC;");
  const documents = queryJson("SELECT * FROM case_documents ORDER BY created_at DESC;");

  const cases = queryJson("SELECT * FROM cases ORDER BY saved_at DESC;").map((row) => ({
    id: row.id,
    accountNumber: row.account_number,
    reviewType: row.review_type,
    workStatus: row.work_status,
    owner: row.owner,
    company: row.company,
    assignedTo: row.assigned_to,
    priority: row.priority,
    dueDate: row.due_date,
    serviceDate: row.service_date,
    payer: row.payer,
    claimAmount: row.claim_amount,
    placeOfService: row.place_of_service,
    filingDeadline: row.filing_deadline,
    procedureCodes: row.procedure_codes,
    diagnosisCodes: row.diagnosis_codes,
    denialReason: row.denial_reason,
    caseNotes: row.case_notes,
    rawDocument: row.raw_document,
    risk: row.risk,
    route: row.route,
    disposition: parseJson(row.disposition_json, {}),
    serviceLines: parseJson(row.service_lines_json, []),
    timeline: parseJson(row.timeline_json, []),
    archivedAt: row.archived_at,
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

  const users = queryJson("SELECT * FROM users ORDER BY created_at ASC;").map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    team: row.team,
    company: row.company,
    status: row.status,
    passwordHash: row.password_hash,
    mustChangePassword: Boolean(row.must_change_password),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  const companies = queryJson("SELECT * FROM companies ORDER BY name ASC;").map((row) => ({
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

  const payerRules = queryJson("SELECT * FROM payer_rules ORDER BY payer ASC;").map((row) => ({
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

  const contacts = queryJson("SELECT * FROM contact_requests ORDER BY created_at DESC;").map((row) => ({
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

  const audit = queryJson("SELECT * FROM audit_log ORDER BY at DESC;").map((row) => ({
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

  await writeJson("cases.json", cases);
  await writeJson("users.json", users);
  await writeJson("companies.json", companies);
  await writeJson("payer-rules.json", payerRules);
  await writeJson("contact-requests.json", contacts);
  await writeJson("audit-log.json", audit);
  console.log(`Exported JSON files from ${dbPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
