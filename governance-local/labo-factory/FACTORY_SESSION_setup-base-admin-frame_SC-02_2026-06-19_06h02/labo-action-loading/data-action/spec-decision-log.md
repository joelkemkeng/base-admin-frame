# Decision log de l'action - setup base-admin-frame

## DEC-ACTION-001 - 2026-06-19 06h02
- **Decision :** demarrer une nouvelle session de setup.
- **Contexte :** l'humain a demande de demarrer un nouveau projet.
- **Raison :** conforme a `SC-02 - SETUP PROJET`.

## DEC-ACTION-002 - 2026-06-19 06h02
- **Decision :** structurer le projet comme mono-projet.
- **Contexte :** l'humain a explicitement choisi "projet mono".
- **Raison :** un seul `governance-local/`, pas de `Log_all_action_history/`.

## DEC-ACTION-003 - 2026-06-19 06h02
- **Decision :** nommer le projet `base-admin-frame`.
- **Contexte :** nom donne explicitement par l'humain.
- **Raison :** identifiant de dossier et d'action.

## DEC-ACTION-004 - 2026-06-19 06h02
- **Decision :** utiliser React comme stack initiale.
- **Contexte :** stack donnee explicitement par l'humain.
- **Raison :** active le profil `react`, tout en signalant que la competence React centrale est encore en version placeholder `0.1.0`.

## DEC-ACTION-005 - 2026-06-19 06h02
- **Decision :** ne pas initialiser l'application React avant validation du plan.
- **Contexte :** regime strict par defaut du scenario SC-02.
- **Raison :** le plan d'action doit etre valide avant execution des steps.

## DEC-ACTION-006 - 2026-06-19 06h02
- **Decision :** valider le perimetre frontend React seul pour le setup initial.
- **Contexte :** la demande mentionne React et ne demande pas explicitement de backend.
- **Raison :** eviter de melanger setup frontend et architecture API sans specification dediee.

## DEC-ACTION-007 - 2026-06-19 06h02
- **Decision :** retenir une protection fine par permissions route/composant/appel API securise.
- **Contexte :** la spec demande explicitement de choisir un mode de protection des composants.
- **Raison :** ce modele est plus extensible et robuste pour une base SaaS reutilisable.

## DEC-ACTION-008 - 2026-06-19 06h02
- **Decision :** utiliser l'union des permissions accordees comme politique initiale.
- **Contexte :** la spec demande de bien gerer les conflits en cas de plusieurs roles.
- **Raison :** politique simple, comprehensible et implementable. Les refus explicites demandent une matrice plus stricte avant implementation.

## DEC-ACTION-009 - 2026-06-19 06h02
- **Decision :** interpreter "bieres tokens" comme `Bearer tokens`.
- **Contexte :** formulation source probablement issue d'une transcription vocale.
- **Raison :** interpretation technique la plus coherente avec une interface admin securisee.
