DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_roles
    WHERE rolname = 'contact_ledger_user'
  ) THEN
    CREATE ROLE contact_ledger_user
      LOGIN
      PASSWORD 'contact_ledger_dev';
  ELSE
    ALTER ROLE contact_ledger_user
      WITH LOGIN
      PASSWORD 'contact_ledger_dev';
  END IF;
END;
$$;

SELECT 'CREATE DATABASE contact_ledger OWNER contact_ledger_user'
WHERE NOT EXISTS (
  SELECT 1
  FROM pg_database
  WHERE datname = 'contact_ledger'
)\gexec

GRANT CONNECT, TEMPORARY ON DATABASE contact_ledger TO contact_ledger_user;
