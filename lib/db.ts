import postgres from "postgres";

// Reuse a single connection across invocations where possible (serverless-friendly).
// `postgres` handles pooling/connection reuse internally.
declare global {
  // eslint-disable-next-line no-var
  var __pgSql: ReturnType<typeof postgres> | undefined;
}

function ensureDb() {
  if (global.__pgSql) {
    return global.__pgSql;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const sql = postgres(connectionString, {
    // Most hosted Postgres (Neon, Supabase, RDS, etc.) require SSL.
    ssl: "require",
    max: 1, // safe default for serverless — avoid exhausting connection limits
  });

  global.__pgSql = sql;
  return sql;
}

export function getDb() {
  return ensureDb();
}

// Make sure the table exists. The CREATE runs once per server instance (the
// promise is cached); if it fails, the cache is cleared so the next call retries.
let schemaReady: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = createSchema().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

async function createSchema() {
  const sql = getDb();
  await sql`
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT,
      message TEXT NOT NULL,
      need TEXT NOT NULL
    );
  `;
  // Added 2026-12: organization type and country. ADD COLUMN IF NOT EXISTS upgrades an existing table in place.
  await sql`ALTER TABLE submissions ADD COLUMN IF NOT EXISTS company_type TEXT`;
  await sql`ALTER TABLE submissions ADD COLUMN IF NOT EXISTS country TEXT`;
}

export type NewSubmission = {
  name: string;
  email: string;
  organization?: string | null;
  message: string;
  need: string;
  companyType?: string | null;
  country?: string | null;
};

export async function insertSubmission(data: NewSubmission) {
  const sql = getDb();
  await ensureSchema();

  const [row] = await sql`
    INSERT INTO submissions (name, email, organization, message, need, company_type, country)
    VALUES (${data.name}, ${data.email}, ${data.organization ?? null}, ${data.message}, ${data.need},
            ${data.companyType || null}, ${data.country || null})
    RETURNING id, created_at;
  `;

  return row;
}
