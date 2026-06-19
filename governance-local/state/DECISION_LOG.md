# DECISION_LOG - historique des décisions structurantes

## DEC-001 - 2026-06-19
- **Décision :** créer `base-admin-frame` comme mono-projet.
- **Contexte :** l'humain a demandé une nouvelle session, un projet mono et le nom
  `base-admin-frame`.
- **Remplace :** aucune décision antérieure.
- **Raison :** un seul `governance-local/` suffit ; pas de niveau group ni journal composite.

## DEC-002 - 2026-06-19
- **Décision :** activer le profil React.
- **Contexte :** l'humain a demandé la stack React.
- **Remplace :** aucune décision antérieure.
- **Raison :** le projet est une interface administrateur frontend.

## DEC-003 - 2026-06-19
- **Décision :** cadrer le setup initial comme frontend React seul.
- **Contexte :** aucune demande explicite de backend n'a été formulée.
- **Remplace :** aucune décision antérieure.
- **Raison :** réduire le périmètre initial et éviter de mélanger setup frontend et
  architecture backend/API sans validation dédiée.

## DEC-004 - 2026-06-19
- **Décision :** choisir une protection fine par permissions comme cible fonctionnelle.
- **Contexte :** la spec demande de choisir un mode de protection et cite les permissions de
  composant, route et appel API sécurisé.
- **Remplace :** aucune décision antérieure.
- **Raison :** plus robuste et extensible qu'une protection simple par rôle pour un socle
  SaaS réutilisable.

## DEC-005 - 2026-06-19
- **Décision :** interpréter "on peux continuer" comme validation du plan de setup et des recommandations proposées.
- **Contexte :** l'humain a autorisé la continuation après le point d'arrêt de validation.
- **Remplace :** aucune décision antérieure.
- **Raison :** avancer sans redemander les mêmes choix, tout en traçant les hypothèses retenues.

## DEC-006 - 2026-06-19
- **Décision :** utiliser l'union des permissions accordées comme politique initiale.
- **Contexte :** la gestion multi-rôles impose une politique explicite de conflit.
- **Remplace :** aucune décision antérieure.
- **Raison :** règle simple et vérifiable pour le setup ; les refus explicites demanderont une matrice dédiée.

## DEC-007 - 2026-06-19
- **Décision :** interpréter la mention "bieres tokens" comme `Bearer tokens`.
- **Contexte :** la spec source semble issue d'une transcription vocale.
- **Remplace :** aucune décision antérieure.
- **Raison :** interprétation cohérente avec une authentification admin moderne.

## DEC-008 - 2026-06-19
- **Décision :** faire tourner et vérifier le projet toujours via Docker.
- **Contexte :** l'humain a explicitement demandé : "il faut faire tourner via docker, et toujours avec docker".
- **Remplace :** le chemin d'exécution Node local implicite du setup initial.
- **Raison :** reproductibilité, cohérence d'environnement et réduction des écarts machine locale.

## DEC-009 - 2026-06-19
- **Décision :** ajouter un audit visuel agent Playwright exécuté uniquement via Docker Compose.
- **Contexte :** l'humain a demandé une vérification visuelle autonome des interfaces codées, avec navigation agent, corrections UI si nécessaire et exécution Docker-only.
- **Remplace :** aucune décision antérieure.
- **Raison :** rendre le contrôle responsive/UX reproductible, tracer les captures dans le labo et éviter de valider une interface seulement par build technique.

## DEC-010 - 2026-06-19
- **Décision :** initialiser le dépôt Git local de `base-admin-frame` sur la branche `main`.
- **Contexte :** l'humain a demandé explicitement : "tu peut git init pour moi".
- **Remplace :** le blocage précédent "Git non initialisé".
- **Raison :** permettre le futur commit de référence avec l'identité humaine configurée.

## DEC-011 - 2026-06-19
- **Décision :** créer le commit de référence et publier `main` vers `https://github.com/joelkemkeng/base-admin-frame.git`.
- **Contexte :** l'humain a fourni la séquence GitHub `git add`, `git commit`, `remote add origin`, `git push -u origin main`.
- **Remplace :** l'état "commit de référence en attente".
- **Raison :** établir le premier point d'historique Git et connecter le dépôt local au dépôt GitHub cible.

## DEC-012 - 2026-06-19
- **Décision :** clôturer le cycle `SC-02 - SETUP PROJET`.
- **Contexte :** l'humain a demandé explicitement de clôturer ce cycle pour passer à une autre action.
- **Remplace :** l'état "SC-02 en phase de clôture".
- **Raison :** tous les gates demandés sont passés, le commit de référence `44cb5d1` est poussé sur `origin/main`, et le projet peut entrer dans une nouvelle action.
