SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = 'contact_ledger'
  AND pid <> pg_backend_pid();

DROP DATABASE IF EXISTS contact_ledger;
DROP ROLE IF EXISTS contact_ledger_user;
