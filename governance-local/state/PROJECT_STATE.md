# PROJECT_STATE - état durable du projet

- **Projet :** `base-admin-frame`
- **Type :** mono-projet
- **Version gouvernance épinglée :** 1.7.4
- **Central référencé :** `../../ROOT_GOUVERNANCE/governance`
- **Profils actifs :** `react`
- **Session active :** aucune
- **Dernière session clôturée :** `FACTORY_SESSION_setup-base-admin-frame_SC-02_2026-06-19_06h02`
- **Dernier scénario clôturé :** `SC-02 - SETUP PROJET`
- **Régime actif :** strict

## Objectif principal

Créer un socle d'interface administrateur React réutilisable pour de futurs SaaS, couvrant
la gestion des utilisateurs, rôles, permissions, organisations, sécurité UI/API, thème SaaS
et retours utilisateur.

## Faits confirmés

- L'humain a demandé une nouvelle session.
- Le projet est mono-projet.
- Le nom du projet est `base-admin-frame`.
- La stack initiale demandée est React.
- La specification source est `C:\GOUVERNANCE-PROJECT\test\idee de projet\idee-1.md`.
- Le corpus central détecté est en version 1.7.4.
- L'audit visuel agent Playwright Docker passe sur desktop, tablette, mobile et très petit écran.
- Le dépôt Git local est initialisé sur la branche `main`.
- L'identité Git détectée est `joelkemkeng <joelkemkeng@gmail.com>`.
- Le remote cible demandé est `https://github.com/joelkemkeng/base-admin-frame.git`.
- Le commit de référence `44cb5d1` est poussé sur `origin/main`.
- Le cycle `SC-02 - SETUP PROJET` est clôturé.

## Décisions actées

- Le setup suit `SC-02 - SETUP PROJET`.
- Le plan d'action a été autorisé par l'humain via "on peux continuer".
- Le setup initial traite le frontend React. Le backend/API réel n'est pas inclus à ce stade,
  sauf décision ultérieure.
- La protection cible est fine par permissions : route, composant et appel API. Les rôles et
  groupes regroupent ces permissions.
- La mention "bieres tokens" est interprétée comme `Bearer tokens` jusqu'à correction
  explicite de l'humain.
- Les audits visuels automatisés doivent passer par `docker compose run --rm visual`.
- Le commit de référence et la publication vers GitHub ont été demandés explicitement par l'humain.
- La clôture du cycle `SC-02` a été demandée explicitement par l'humain le 2026-06-19.

## Hypothèses en cours

- Le tooling React sera Vite + React + TypeScript, sauf changement demandé.
- La politique initiale de permissions effectives sera l'union des permissions accordées.
- Les refus explicites (`deny`) ne seront ajoutés que si le modèle de conflit est formalisé.

## Contraintes importantes

- Ne pas écrire dans `ROOT_GOUVERNANCE/governance/` ni dans `ROOT_GOUVERNANCE/Expertise/`.
- Ne pas modifier les copies locales d'expertise une fois installées.
- Respecter la gestion d'erreurs visible et les feedbacks utilisateur pour toute action.
- Préserver la responsivité et le theming SaaS dès le setup.
- Toujours fournir les commandes Docker/Compose comme chemin d'exécution principal.
- Conserver les captures et rapports visuels dans le labo local `history-test/horodate-*/visual/`.

