# base-admin-frame

Socle d'interface administrateur React pour de futurs SaaS.

## Statut

Projet en cours de setup sous `SC-02 - SETUP PROJET`.

## Intention

Fournir une base admin structurée pour gérer l'identité, les utilisateurs, les rôles, les permissions, les organisations, la protection UI/API, le thème SaaS et les retours utilisateur.

## Gouvernance

Le projet est un mono-projet. Son cadre local est dans `governance-local/` et référence le central via `governance-local/governance.lock`.

## Exécution obligatoire via Docker

Ne pas installer ni lancer le projet avec Node/npm local comme chemin nominal. Docker Compose est le chemin officiel.

```powershell
# Démarrer le serveur de développement
docker compose up -d --build app

# Vérifier lint + tests + build
docker compose run --rm checks

# Audit visuel agent Playwright
docker compose run --rm visual

# Démarrer l'image preview production
docker compose up -d --build preview

# Arrêter les services
docker compose down
```

URLs :

- Dev Vite : http://127.0.0.1:5173
- Preview Nginx : http://127.0.0.1:8080
- Health preview : http://127.0.0.1:8080/health

## Gates validés

- `docker compose run --rm checks` : TypeScript, Vitest et build Vite passent.
- `docker compose run --rm visual` : parcours agent Playwright desktop/tablette/mobile/tiny passe.
- Build Docker avec `npm ci` : reproductible via `package-lock.json`.
- Audit npm pendant build Docker : `0 vulnerabilities`.
