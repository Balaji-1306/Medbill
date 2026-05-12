PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  team TEXT,
  company TEXT,
  status TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  must_change_password INTEGER DEFAULT 0,
  created_at TEXT,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS companies (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact TEXT,
  email TEXT,
  phone TEXT,
  team TEXT,
  status TEXT NOT NULL,
  created_at TEXT,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS cases (
  id TEXT PRIMARY KEY,
  account_number TEXT,
  review_type TEXT,
  work_status TEXT,
  owner TEXT,
  company TEXT,
  assigned_to TEXT,
  priority TEXT,
  due_date TEXT,
  service_date TEXT,
  payer TEXT,
  claim_amount REAL,
  place_of_service TEXT,
  filing_deadline TEXT,
  procedure_codes TEXT,
  diagnosis_codes TEXT,
  denial_reason TEXT,
  case_notes TEXT,
  raw_document TEXT,
  risk REAL,
  route TEXT,
  disposition_json TEXT,
  service_lines_json TEXT,
  timeline_json TEXT,
  archived_at TEXT,
  saved_at TEXT,
  updated_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_cases_company ON cases(company);
CREATE INDEX IF NOT EXISTS idx_cases_payer ON cases(payer);
CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(work_status);
CREATE INDEX IF NOT EXISTS idx_cases_priority ON cases(priority);
CREATE INDEX IF NOT EXISTS idx_cases_assigned_to ON cases(assigned_to);

CREATE TABLE IF NOT EXISTS case_comments (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL,
  text TEXT NOT NULL,
  author_name TEXT,
  author_email TEXT,
  created_at TEXT,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS case_documents (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL,
  type TEXT,
  file_name TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  stored_name TEXT,
  url TEXT,
  notes TEXT,
  uploaded_by TEXT,
  uploaded_by_email TEXT,
  created_at TEXT,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS payer_rules (
  id TEXT PRIMARY KEY,
  payer TEXT NOT NULL,
  timely_filing_days TEXT,
  appeal_method TEXT,
  portal_url TEXT,
  required_documents TEXT,
  denial_codes TEXT,
  notes TEXT,
  status TEXT,
  created_at TEXT,
  updated_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_payer_rules_payer ON payer_rules(payer);

CREATE TABLE IF NOT EXISTS contact_requests (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT,
  issue_type TEXT,
  case_id TEXT,
  message TEXT,
  status TEXT,
  created_at TEXT,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS audit_log (
  id TEXT PRIMARY KEY,
  at TEXT,
  actor_id TEXT,
  actor_name TEXT,
  actor_email TEXT,
  actor_role TEXT,
  company TEXT,
  action TEXT,
  target_type TEXT,
  target_id TEXT,
  detail TEXT
);

CREATE INDEX IF NOT EXISTS idx_audit_at ON audit_log(at);
CREATE INDEX IF NOT EXISTS idx_audit_target ON audit_log(target_type, target_id);
