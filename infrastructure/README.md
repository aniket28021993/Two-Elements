# Infrastructure

Local infrastructure is intentionally isolated from application code. `docker-compose.yml` starts PostgreSQL 16 with a persistent named volume and a readiness health check.

Production should use managed PostgreSQL, TLS, secret management, automated backups, object storage plus CDN for product media, centralized logging/metrics, and separate frontend/backend deployment pipelines. Never use the local credentials outside development.
