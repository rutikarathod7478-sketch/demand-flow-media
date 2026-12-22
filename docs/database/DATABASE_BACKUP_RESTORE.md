# DemandFlow Media — Backup & Restore

## Backup (Docker)
```bash
docker exec demandflow-dev-postgres pg_dump -U postgres -d demandflow -Fc > demandflow_backup.dump
```

## Backup (Direct PostgreSQL)
```bash
pg_dump -h "$POSTGRES_HOST" -p "$POSTGRES_PORT" -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc -f demandflow_backup.dump
```

## Restore (Docker)
```bash
cat demandflow_backup.dump | docker exec -i demandflow-dev-postgres pg_restore -U postgres -d demandflow --clean --if-exists --no-owner
```

## Notes
- Never run `docker compose down -v` in production — it removes persistent PostgreSQL volumes.
- Always test restores against a staging database before relying on a backup.
