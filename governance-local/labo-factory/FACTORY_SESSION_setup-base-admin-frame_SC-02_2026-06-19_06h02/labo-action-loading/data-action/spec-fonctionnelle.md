# Specification fonctionnelle - base-admin-frame

> Statut : cadrage valide pour le setup initial via autorisation humaine "on peux continuer". Les decisions ci-dessous s'appliquent jusqu'a correction explicite.

## Objectif confirme

Construire un socle d'interface administrateur React reutilisable pour de futurs SaaS. Le projet doit servir de base structurante pour eviter de reimplementer a chaque SaaS la gestion des utilisateurs, roles, permissions, organisations, securite et interfaces d'administration.

## Perimetre fonctionnel demande

- Authentification : login et mot de passe oublie.
- Gestion des utilisateurs.
- Gestion des roles.
- Gestion des groupes de roles.
- Gestion des permissions.
- Gestion des groupes de permissions.
- Association permissions -> roles.
- Association groupes de permissions -> roles.
- Association roles -> utilisateurs.
- Association groupes de roles -> utilisateurs.
- Heritage des permissions par roles.
- Gestion des conflits lorsque plusieurs roles ou groupes de roles sont affectes a un utilisateur.
- Gestion des organisations.
- Association utilisateurs -> organisations.
- Hierarchie des organisations.
- Visualisation de la hierarchie des organisations.
- Roles globaux/publics accessibles a toutes les organisations.
- Roles prives/specifiques a une organisation.
- Statistiques d'administration, notamment nombre d'utilisateurs par organisation.
- Protection des routes, composants et appels API selon un modele de permission a definir.

## Exigences UX/UI non negociables

- Interfaces structurees, coherentes, harmonisees et extensibles.
- Ajout futur d'un menu, module ou entite sans refonte lourde.
- Responsive et adaptatif sur grand ecran, PC, tablette, mobile et tres petits ecrans.
- Theming SaaS : logo, couleurs et charte graphique configurables.
- Composants epures et lisibles.
- Gestion des listes longues : defilement controle, pagination et/ou chargement progressif.
- Gestion systematique des loaders pendant les attentes reseau ou actions longues.
- Retour visible pour toute action utilisateur : toast, modal, message inline ou autre feedback adapte.
- Messages d'erreur clairs pour l'utilisateur, jamais uniquement en console.
- Prevention des boucles d'appels de requetes.
- Le curseur de saisie ne doit apparaitre que sur champs editables/formulaires, pas sur textes statiques.
- Architecture preparant l'ajout futur de bulles d'aide et guides step-by-step pour nouveaux utilisateurs.

## Points initialement ouverts

1. **Mode de protection des composants.** Tranche pour le setup initial : protection fine par permissions route/composant/appel API securise.
2. **Strategie de conflit de permissions.** Tranche pour le setup initial : union des permissions accordees, sans refus explicite tant qu'une matrice dediee n'est pas formalisee.
3. **Perimetre backend.** Tranche pour le setup initial : frontend React avec contrats API/mocks si necessaire, sans backend reel.
4. **Tokens.** La mention "bieres tokens" est interpretee comme `Bearer tokens`.
5. **Niveau du setup initial.** Tranche : squelette React structure et patterns transverses, pas implementation exhaustive de tous les modules metier.

## Risques et limites

- Le perimetre fonctionnel est large. Le traiter comme une seule feature conduirait a un projet trop gros, difficile a verifier. Il faut un socle puis des increments.
- Une protection uniquement cote React n'est pas une securite suffisante : les droits doivent aussi etre verifies cote API dans un vrai SaaS.
- La gestion multi-roles/multi-organisations peut devenir contradictoire sans politique de resolution explicite.
- Le profil React central est en version `0.1.0`, donc incomplet. Il peut guider la structure, mais ne suffit pas comme couverture exhaustive de bonnes pratiques React.

## Decisions validees pour le setup initial

- **Perimetre :** frontend React seul pour ce setup. Les API reelles et le backend seront traites separement si demandes.
- **Mode de protection :** protection fine par permissions, avec permissions de route, composant et appel API securise.
- **Role des roles/groupes :** les roles et groupes de roles servent a regrouper et transmettre des permissions.
- **Politique initiale de conflits :** les permissions accordees sont fusionnees par union. Aucun refus explicite (`deny`) n'est implemente tant qu'une matrice de conflit n'est pas formalisee.
- **Tokens :** la mention source "bieres tokens" est interpretee comme `Bearer tokens`.
- **UX obligatoire :** toute action doit produire un retour utilisateur visible, et toute attente asynchrone doit exposer un loader ou un etat de chargement.

