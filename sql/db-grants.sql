ALTER SCHEMA public OWNER TO contact_ledger_user;
ALTER TABLE IF EXISTS contacts OWNER TO contact_ledger_user;

GRANT USAGE ON SCHEMA public TO contact_ledger_user;
GRANT SELECT, INSERT, UPDATE, DELETE
ON ALL TABLES IN SCHEMA public
TO contact_ledger_user;

ALTER DEFAULT PRIVILEGES FOR ROLE contact_ledger_user IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLES TO contact_ledger_user;

GRANT USAGE ON SCHEMA public TO contact_ledger_user;

GRANT SELECT, INSERT, UPDATE, DELETE
ON ALL TABLES IN SCHEMA public
TO contact_ledger_user;