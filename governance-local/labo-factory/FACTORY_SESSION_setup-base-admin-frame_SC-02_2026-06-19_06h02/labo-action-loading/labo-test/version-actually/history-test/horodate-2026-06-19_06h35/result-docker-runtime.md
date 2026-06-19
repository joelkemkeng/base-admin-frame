# Résultat de test - Docker runtime

- **Date :** 2026-06-19 06h35
- **Contexte :** vérification runtime des services Docker.
- **Verdict :** PASS

## Commandes vérifiées

- `docker compose up -d --build app` : service démarré.
- `docker compose up -d --build preview` : service démarré.
- `Invoke-WebRequest http://127.0.0.1:5173` : HTTP 200, titre `base-admin-frame`.
- `Invoke-WebRequest http://127.0.0.1:8080` : HTTP 200, titre `base-admin-frame`.
- `Invoke-WebRequest http://127.0.0.1:8080/health` : HTTP 200, body `ok`.

## Ports actifs

- Dev Vite : `127.0.0.1:5173`
- Preview Nginx : `127.0.0.1:8080`
