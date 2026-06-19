# HANDOFF - reprise inter-session / inter-agent

- **Où on en est :** setup `SC-02` clôturé pour `base-admin-frame`.
- **Ce qui vient d'être fait :** gouvernance locale, expertises locales, specs, squelette React, modèle permissions, UI admin, Dockerfile, Docker Compose, preview Nginx, lockfile reproductible et audit visuel agent Playwright Docker.
- **Validation réalisée :** `docker compose run --rm checks` passe : TypeScript, Vitest et build Vite. `docker compose run --rm visual` passe sur desktop/tablette/mobile/tiny. Build Docker avec `npm ci` : `0 vulnerabilities`.
- **Runtime actif :** service dev sur `http://127.0.0.1:5173`, preview sur `http://127.0.0.1:8080`, health sur `http://127.0.0.1:8080/health`.
- **Ce qui reste :** ouvrir une nouvelle action avec routage gouvernance avant toute modification.
- **Points d'attention :**
  - toujours utiliser Docker Compose, pas Node/npm local ;
  - Git est initialisé sur `main` ;
  - identité Git détectée : `joelkemkeng <joelkemkeng@gmail.com>` ;
  - remote cible demandé : `https://github.com/joelkemkeng/base-admin-frame.git` ;
  - commit de référence poussé : `44cb5d1 first commit` ;
  - cycle `SC-02 - SETUP PROJET` clôturé le 2026-06-19 ;
  - le profil React central reste en `0.1.0`, donc incomplet ;
  - la politique de conflit actuelle est l'union des permissions accordées, sans `deny` ;
  - les rapports visuels sont produits dans `governance-local/labo-factory/.../history-test/horodate-*/visual/` ;
  - les services Docker `app` et `preview` sont démarrés au moment de ce handoff.
- **Prochaine action concrète :** demander la prochaine action et la router avant exécution.
