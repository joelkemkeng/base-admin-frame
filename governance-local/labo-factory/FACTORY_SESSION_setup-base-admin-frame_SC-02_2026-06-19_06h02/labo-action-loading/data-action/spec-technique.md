# Specification technique - base-admin-frame

> Statut : specification technique validee pour le setup initial via autorisation humaine "on peux continuer".

## Hypothese technique proposee

- Application frontend React en TypeScript.
- Organisation feature-based par defaut, conforme a `DEF-01`.
- Build tooling propose : Vite + React + TypeScript.
- Backend non inclus dans ce setup initial sauf decision contraire de l'humain.
- Acces API centralise via un client dedie, conforme a `DEF-09`.

## Structure cible proposee

```text
base-admin-frame/
├── governance-local/
└── src/
    ├── app/
    ├── shared/
    │   ├── api/
    │   ├── feedback/
    │   ├── layout/
    │   ├── permissions/
    │   ├── theme/
    │   └── ui/
    ├── features/
    │   ├── auth/
    │   ├── dashboard/
    │   ├── users/
    │   ├── roles/
    │   ├── permissions/
    │   └── organizations/
    └── test/
```

## Principes techniques obligatoires

- Types explicites pour utilisateurs, organisations, roles, groupes de roles, permissions, groupes de permissions et affectations.
- Validation precoce des donnees recues, conforme a `DEF-05` et `LL-01`.
- Client API centralise avec gestion d'erreurs utilisateur, convention d'URL stable et prevention des redirections parasites (`LL-03`).
- Toute action asynchrone expose un etat loading, success ou error visible.
- Aucun appel reseau direct disperse dans les composants.
- Protections de routes, composants et appels API via une couche `permissions/` centralisee.
- Systeme de theme base sur des tokens configurables : couleurs, logo, marque.
- Layout responsive par conception, avec contraintes explicites pour les listes, tables et panneaux.
- Gestion des listes longues par pagination, virtualisation ou chargement progressif selon le volume.
- Aucun champ ou texte statique rendu editable par accident.
- Abonnements/evenements futurs compatibles multi-listeners, conforme a `LL-02`.

## Modele de permissions valide pour le setup initial

Entites candidates :
- `User`
- `Organization`
- `Role`
- `RoleGroup`
- `Permission`
- `PermissionGroup`
- `UserRoleAssignment`
- `UserRoleGroupAssignment`
- `RolePermissionAssignment`
- `RolePermissionGroupAssignment`

Politique de conflit pour le setup initial :
- les permissions accordees sont fusionnees par union ;
- aucun refus explicite (`deny`) n'est implemente sans matrice de conflit dediee ;
- l'architecture doit rester extensible pour ajouter plus tard une politique `deny`, priorite ou matrice par permission.

## Verification attendue

- Build React passe.
- Lint passe.
- Tests unitaires ou de composants minimum passent.
- Documentation de test reproductible presente dans le labo.
- Aucun secret, aucune URL variable ni chemin machine en dur.


## Exécution et vérification Docker

- Docker Compose est le chemin officiel d'exécution, de test et de build.
- Le service `app` lance le serveur Vite sur `0.0.0.0:5173` exposé en `127.0.0.1:5173`.
- Le service `checks` exécute `npm run lint`, `npm run test` et `npm run build` dans un conteneur.
- Le service `preview` sert le build de production via Nginx sur `127.0.0.1:8080`.
- Le Dockerfile utilise `npm ci` et `package-lock.json` pour garantir la reproductibilité.
