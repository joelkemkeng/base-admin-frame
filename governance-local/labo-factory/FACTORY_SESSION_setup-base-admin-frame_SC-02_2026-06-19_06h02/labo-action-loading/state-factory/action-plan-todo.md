# Plan d'action - setup base-admin-frame

- **Step courant :** aucun - cycle termine
- **Regime :** strict
- **Statut du plan :** termine

| # | Step | Done (critere observable) | Etat | Gate (tests/validation) | Commit |
|---|------|---------------------------|------|-------------------------|--------|
| 1 | Brancher la gouvernance locale complete | `governance.lock`, `OVERRIDES.md`, `BUSINESS_RULES.md`, `governance-proposals/_TEMPLATE.md`, `state/` crees et coherents avec le central 1.7.4 | fait | tests: verification chemins/version OK / validation: "on peux continuer" | - |
| 2 | Installer les expertises locales | `expertise-local/Gouverneur_work`, `expertise-local/ReactJS` et `expertise.lock` crees depuis le central sans modification sauvage | fait | tests: versions verifiees / validation: "on peux continuer" | - |
| 3 | Valider la specification fonctionnelle du socle admin/SaaS | Spec fonctionnelle validee : auth, utilisateurs, roles, permissions, organisations, conflits, UX, theming et decisions ouvertes tranchees | fait | tests: coherence spec verifiee / validation: "on peux continuer" | - |
| 4 | Definir la specification technique React | Architecture React TypeScript, structure feature-based, client API, modele permissions, theme, erreurs, loaders et tests documentes | fait | tests: coherence spec verifiee / validation: "on peux continuer" | - |
| 5 | Initialiser le squelette React | Projet React TypeScript cree avec scripts build/lint/test prevus, sans secret et sans chemin machine | fait | tests: Docker checks PASS / validation: Docker-only applique | - |
| 6 | Poser la structure applicative admin | Dossiers et modules de base crees : auth, dashboard, users, roles, permissions, organizations, theme, shared | fait | tests: Docker build PASS / validation: structure creee | - |
| 7 | Poser les patterns transverses obligatoires | Patterns loaders, feedback action, erreurs utilisateur, pagination/scroll, responsive, theming SaaS, protection UI/API et prevention des boucles de requetes poses | fait | tests: Docker build PASS / validation: patterns presents | - |
| 8 | Documenter et verifier les tests de setup | Scenarios de recette, resultats de build/lint/test et documentation de test reproductible crees | fait | tests: Docker checks/runtime PASS / validation: resultats ecrits | - |
| 9 | Review finale, handoff et commit de reference | Review globale PASS/PASS WITH NOTES, `PROJECT_STATE.md` et `HANDOFF.md` a jour, commit humain si Git disponible | fait | tests: Docker checks PASS + audit visuel PASS / validation: commit/push demande par l'humain | `44cb5d1` pousse sur `origin/main` |

## Decisions resolues pendant le setup
- Mode de protection des composants : permissions fines route/composant/appel API.
- Perimetre du setup : frontend React seul, backend/API hors perimetre actuel.
- Strategie de conflit initiale : union des permissions accordees, sans `deny` tant qu'une matrice n'est pas formalisee.
- Strategie d'authentification/token : "bieres tokens" interprete comme `Bearer tokens`.
- Tooling React : Vite 8, React 19, TypeScript 6, Vitest 4, execution Docker Compose obligatoire.

## Notes d'avancement (append-only)
- 2026-06-19 06h02 - Plan de setup cree en brouillon, attente de validation humaine avant execution des steps.
- 2026-06-19 06h02 - Plan valide par l'humain via "on peux continuer"; execution des steps autorisee.
- 2026-06-19 06h02 - Step 1 termine : gouvernance locale branchee, central resolu, version 1.7.4 coherente.


- 2026-06-19 06h02 - Step 2 termine : expertises locales installees et versions verifiees (`Gouverneur_work` 1.0.0, `ReactJS` 0.1.0).

- 2026-06-19 06h02 - Steps 3 et 4 termines : decisions fonctionnelles et specification technique tracees.

- 2026-06-19 06h35 - Docker-only impose par l'humain; Dockerfile, Compose, preview Nginx et lockfile ajoutes.
- 2026-06-19 06h35 - Docker checks PASS : lint, tests, build; audit npm 0 vulnerabilities.
- 2026-06-19 06h35 - Docker runtime PASS : dev 5173, preview 8080, health 8080/health.
- 2026-06-19 06h35 - Commit de reference non execute : `base-admin-frame` n'est pas un repo Git.
- 2026-06-19 09h14 - Audit visuel agent Docker PASS : Playwright desktop/tablette/mobile/tiny, captures et rapport dans `history-test/horodate-*/visual/`.
- 2026-06-19 09h21 - Audit visuel final Docker PASS apres inspection manuelle : menu desktop, table utilisateurs mobile et roles mobile corriges. Run final : `history-test/horodate-2026-06-19_07h1921/visual/`.
- 2026-06-19 09h24 - Run final de reference mis a jour apres garde-fou Docker `test:visual` : `history-test/horodate-2026-06-19_07h2309/visual/`.
- 2026-06-19 09h24 - Git initialise sur `main`; identite detectee `joelkemkeng <joelkemkeng@gmail.com>`; commit non execute car la demande portait uniquement sur `git init`.
- 2026-06-19 09h31 - L'humain demande le premier commit et le push vers `https://github.com/joelkemkeng/base-admin-frame.git`.
- 2026-06-19 09h39 - Cycle `SC-02 - SETUP PROJET` cloture a la demande de l'humain; projet pret pour une nouvelle action.
