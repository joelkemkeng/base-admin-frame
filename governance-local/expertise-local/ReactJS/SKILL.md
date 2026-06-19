# ReactJS — compétence technique (profil react)

**Version :** 0.1.0 (placeholder structuré — à compléter)
**Famille :** Expertise_technique (activée par les projets de profil `react`)
**Périmètre :** bonnes pratiques de développement front avec React.

> ⚠️ **Ceci est un exemple de compétence, volontairement partiel.** Il montre la *structure*
> attendue d'une compétence technique. Le contenu complet sera produit ensuite et remplacera
> ce placeholder, via le mécanisme de version (`13-EXPERTISE.md`).

---

## Comment cette compétence est utilisée

- Pendant **DEV-STEP** : comment bien implémenter en React.
- Pendant **REVIEW-GOV** : la grille « bonnes pratiques du profil » que la review applique.
- Toujours en cohérence avec les invariants (`01`) et defaults (`02`) de la doctrine — la
  compétence **précise** le savoir-faire React, elle ne contredit jamais la doctrine.

---

## Structure attendue (à remplir)

Une compétence technique complète couvre, par sujet, des règles + patterns + checklists +
exemples. Pour React, les sujets prévus :

### 1. Structure des composants
- Un composant = une responsabilité ; extraction au-delà d'une taille raisonnable (cf. DEF-02).
- Séparation présentation / logique (logique dans hooks/services, cf. DEF-03).
- *(à compléter : conventions de nommage, organisation des fichiers, composition vs héritage)*

### 2. Gestion d'état
- Cohérence des structures de données (cf. lesson `LL-01`) : même forme partout, validée tôt.
- *(à compléter : état local vs global, choix de lib, quand lever l'état, éviter les re-renders)*

### 3. Hooks
- Référence de callback stable (`useCallback`) pour les abonnements (cf. lesson `LL-02`).
- Cleanup systématique des effets (cf. DEF-07).
- *(à compléter : règles des hooks, hooks custom, dépendances d'effet, pièges courants)*

### 4. Systèmes d'événements / temps réel
- Multi-listeners par défaut (cf. lesson `LL-02` et DEF-06).
- *(à compléter : WebSocket, pub/sub, patterns d'abonnement)*

### 5. Réseau / API
- Cohérence des URLs, slash final (cf. lesson `LL-03` et DEF-08).
- Client HTTP centralisé (cf. DEF-09).
- *(à compléter : gestion d'erreurs réseau, retries, états de chargement)*

### 6. Gestion d'erreurs front
- Tout état d'erreur a un rendu défini (cf. INV-02) ; error boundaries.
- *(à compléter : stratégie d'error boundary, messages utilisateur, fallback UI)*

### 7. Accessibilité
- *(à compléter : sémantique HTML, ARIA, navigation clavier, contrastes)*

### 8. Performance
- *(à compléter : mémoïsation, code splitting, lazy loading, virtualisation, profiling)*

### 9. Tests
- Tests UI isolés (cf. DEF-10) ; tests de non-régression.
- *(à compléter : testing-library, stratégie de test composant/hook, mocks)*

---

## Checklist React (squelette — à enrichir)

- [ ] Composant à responsabilité unique.
- [ ] Logique hors du rendu (hooks/services).
- [ ] Structures de données cohérentes et validées tôt.
- [ ] Effets nettoyés avec la bonne référence.
- [ ] Systèmes d'événements multi-listeners.
- [ ] États d'erreur rendus, pas d'écran cassé.
- [ ] Tests présents (nominal, cas limites, erreurs, non-régression).

---

## Note de version
`0.1.0` = squelette de référence. La version complète détaillera chaque sujet avec des
exemples concrets, des anti-patterns, et des règles précises actionnables par un agent.
