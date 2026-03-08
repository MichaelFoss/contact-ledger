import { Pool } from 'pg';

export const pool = new Pool({
  host: process.env.PGHOST ?? 'localhost',
  port: Number(process.env.PGPORT ?? 5432),
  database: process.env.PGDATABASE ?? 'contact_ledger',
  user: process.env.PGUSER ?? 'contact_ledger_user',
  password: process.env.PGPASSWORD ?? 'contact_ledger_dev',
});
