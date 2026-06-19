# BUSINESS_RULES - règles métier du projet

> Ces règles concrétisent le métier de `base-admin-frame`. Elles renforcent la gouvernance
> centrale mais ne l'affaiblissent pas.

## Domaine

`base-admin-frame` est un socle admin/SaaS React destiné à mutualiser les interfaces de
gestion d'identité, utilisateurs, rôles, permissions, organisations et sécurité pour de
futures applications SaaS.

## Règles fonctionnelles locales

- L'application doit gérer les utilisateurs, rôles, groupes de rôles, permissions, groupes
  de permissions et organisations.
- Un utilisateur peut recevoir des rôles et des groupes de rôles.
- Un rôle peut recevoir des permissions et des groupes de permissions.
- Les permissions effectives d'un utilisateur proviennent des associations directes et
  héritées via rôles/groupes.
- Les organisations peuvent être hiérarchiques.
- Les rôles publics/globaux sont accessibles à toutes les organisations.
- Les rôles privés sont rattachés à une organisation spécifique.
- Les conflits de permissions doivent suivre une politique explicite avant implémentation
  fonctionnelle.

## Règles UX locales

- Toute action utilisateur doit produire un retour visible et spécifique : toast, modal,
  message inline ou autre feedback adapté.
- Toute action asynchrone doit afficher un loader ou un état d'attente observable.
- Les erreurs utilisateur doivent être compréhensibles et visibles dans l'interface, pas
  seulement dans la console.
- Les listes longues doivent prévoir pagination, défilement contrôlé, virtualisation ou
  chargement progressif selon le volume.
- L'interface doit être responsive sur grand écran, PC, tablette, mobile et très petit écran.
- La charte SaaS doit être configurable : logo, couleurs et tokens de thème.
- Les textes statiques ne doivent pas devenir éditables au clic ; le curseur de saisie est
  réservé aux champs réellement éditables.
- L'architecture doit permettre d'ajouter plus tard des bulles d'aide et guides step-by-step.

## Décisions validées le 2026-06-19

- Projet mono.
- Stack initiale : React.
- Setup initial : frontend React seul, avec contrats API/mocks si nécessaire.
- Modèle recommandé pour la protection : permissions fines route/composant/appel API,
  rôles et groupes servant de regroupements.
- Tokens : interprétation validée provisoirement comme `Bearer tokens`.
