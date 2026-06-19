# Scenario de validation recette - setup base-admin-frame

> Statut : brouillon a completer pendant les steps d'execution.

## Objectif

Verifier que le setup du projet `base-admin-frame` est complet, reproductible et conforme a la gouvernance 1.7.4.

## Controles attendus

- Le projet est mono-projet et contient un seul `governance-local/`.
- `governance.lock` reference le central via un chemin relatif resolu depuis le dossier du lock.
- La version epinglee est `1.7.4`.
- Les fichiers `OVERRIDES.md`, `BUSINESS_RULES.md`, `state/PROJECT_STATE.md`, `state/DECISION_LOG.md`, `state/HANDOFF.md` existent.
- Les expertises locales `Gouverneur_work` et `ReactJS` existent avec un `expertise.lock`.
- Le squelette React build sans erreur via Docker Compose.
- Les commandes de lint/test definies passent.
- Les patterns obligatoires sont presents : erreurs visibles, loaders, feedback action, theme configurable, responsive, permissions centralisees.
- Aucun secret, chemin absolu machine ou valeur sensible variable n'est code en dur.

## Resultat attendu

Verdict final : PASS ou PASS WITH NOTES. Un REJECT bloque la cloture.

## Commandes de validation Docker

```powershell
docker compose run --rm checks
docker compose up -d --build app
docker compose up -d --build preview
```

## URLs de validation

- Dev : `http://127.0.0.1:5173`
- Preview : `http://127.0.0.1:8080`
- Health : `http://127.0.0.1:8080/health`
