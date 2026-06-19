# Scenario de creation recette - setup base-admin-frame

> Statut : brouillon a completer pendant les steps d'execution.

## Donnees de test initiales candidates

- Utilisateur administrateur global.
- Organisation racine.
- Organisation enfant.
- Role public/global.
- Role prive lie a une organisation.
- Permission de route.
- Permission de composant.
- Permission d'appel API.
- Groupe de permissions.
- Groupe de roles.

## Précondition Docker

Lancer `docker compose up -d --build app` puis ouvrir `http://127.0.0.1:5173`.

## Parcours de recette cible

1. Ouvrir l'application.
2. Voir une interface de login.
3. Declencher une action et observer un loader puis un feedback clair.
4. Acceder au dashboard admin.
5. Visualiser les modules utilisateurs, roles, permissions et organisations.
6. Verifier que l'interface reste responsive sur desktop, tablette et mobile.
7. Verifier que le theme peut etre modifie via tokens/configuration.
8. Verifier qu'un texte statique ne devient pas editable au clic.
9. Verifier qu'une liste longue prevoit pagination, defilement controle ou chargement progressif.
10. Verifier que les erreurs sont visibles dans l'UI et non uniquement en console.

## Points non testables avant decision

- Strategie finale de conflit de permissions.
- Mode final de protection des composants.
- Backend/API reel si le setup reste frontend uniquement.

