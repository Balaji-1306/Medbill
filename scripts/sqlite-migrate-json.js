const {
  dbPath,
  initDatabase,
  insert,
  readJson,
  runSql,
  sqlJson,
  sqlValue,
} = require("./sqlite-lib");

async function main() {
  await initDatabase();
  runSql(
    [dbPath],
    [
      "PRAGMA foreign_keys = OFF;",
      "DELETE FROM audit_log;",
      "DELETE FROM contact_requests;",
      "DELETE FROM payer_rules;",
      "DELETE FROM case_documents;",
      "DELETE FROM case_comments;",
      "DELETE FROM cases;",
      "DELETE FROM companies;",
      "DELETE FROM users;",
      "PRAGMA foreign_keys = ON;",
    ].join("\n"),
  );

  const users = await readJson("users.json");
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

  const companies = await readJson("companies.json");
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

  const cases = await readJson("cases.json");
  cases.forEach((caseData) => {
    insert("cases", {
      id: sqlValue(caseData.id),
      account_number: sqlValue(caseData.accountNumber),
      review_type: sqlValue(caseData.reviewType),
      work_status: sqlValue(caseData.workStatus),
      owner: sqlValue(caseData.owner),
      company: sqlValue(caseData.company),
      assigned_to: sqlValue(caseData.assignedTo),
      priority: sqlValue(caseData.priority),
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
  });

  const payerRules = await readJson("payer-rules.json");
  payerRules.forEach((rule) => {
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

  const contacts = await readJson("contact-requests.json");
  contacts.forEach((request) => {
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

  const audit = await readJson("audit-log.json");
  audit.forEach((event) => {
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
  });

  console.log(`Migrated JSON data into ${dbPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
