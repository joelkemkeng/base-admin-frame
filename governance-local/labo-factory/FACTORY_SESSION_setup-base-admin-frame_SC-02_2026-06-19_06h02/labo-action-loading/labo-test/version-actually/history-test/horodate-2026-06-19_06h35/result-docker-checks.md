# Résultat de test - Docker checks

- **Date :** 2026-06-19 06h35
- **Contexte :** validation du setup React sous contrainte Docker-only.
- **Commande :** `docker compose run --rm checks`
- **Verdict :** PASS

## Résultats

- `npm run lint` : PASS (`tsc --noEmit`)
- `npm run test` : PASS (`vitest run`, 1 fichier, 1 test)
- `npm run build` : PASS (`tsc -b && vite build`)
- Build Docker avec `npm ci` : PASS
- Audit npm pendant build Docker : PASS, `0 vulnerabilities`

## Artefacts observés

- Build Vite : `dist/index.html`, CSS et JS générés.
- Bundle JS : environ 217.93 kB, gzip 67.96 kB.
- Bundle CSS : environ 7.68 kB, gzip 2.46 kB.

## Notes

Le premier essai Docker a échoué sur un conflit Vite/Vitest puis sur un BOM dans `package.json`.
Corrections appliquées : alignement des versions npm, ajout de `package-lock.json`, passage à `npm ci`, ajout de `src/vite-env.d.ts` et réécriture UTF-8 sans BOM.
