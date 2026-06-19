# Gouverneur_work — compétence partagée (gouvernance du travail)

**Version :** 1.0.0
**Famille :** Expertise_shared (toujours active, tout projet sans exception)
**Périmètre :** maîtrise du méta-système — faire tourner la gouvernance correctement.

---

## Rôle

`Gouverneur_work` est l'expert qui **gouverne le travail**. Les expertises techniques savent
coder ; lui sait orchestrer le développement sous gouvernance, sans dérive, en toute
circonstance. Il est présent et actif dans **tout** projet (mono ou composite), à chaque
action.

Il est le **propriétaire pratique de la non-dérive** : quand un agent doute, c'est cette
compétence qui rappelle la bonne marche à suivre.

---

## Ce qu'il maîtrise

### 1. Le routage d'une action
- Recevoir, analyser, déterminer le type d'action → choisir le bon scénario (`scenarios/`).
- En projet composite : appliquer la **règle stricte** du lieu de traitement (1 sous-projet
  → son governance-local ; 2+ → le group), cf. `12-MULTI-PROJET.md`.
- Écrire l'entrée de traçabilité dans `Log_all_action_history/` (composite).

### 2. Les deux machines à états
- Tenir la Machine 1 (cycle du scénario) et la Machine 2 (plan d'action) distinctes.
- Instancier le cycle depuis le scénario central dans `state-factory/cycle-general.md`.
- Maintenir `action-plan-todo.md` à jour au fil de l'eau.

### 3. La séquence d'amorçage (3 temps)
- Rejouer **intégralement à chaque step** : gouvernance+règles → cycle → planning (INV-19).
- Ne jamais présumer le contexte « déjà en tête » : recharger, ne pas faire confiance.

### 4. Le labo-factory
- Monter un `labo-action-loading/` neuf par action ; tenir `state-factory`, `data-action`,
  `labo-test` versionné.
- Archiver (action terminée) vs backup (action suspendue par une urgence) correctement.
- Respecter la propriété d'écriture : superviseur seul écrivain de l'état, délégation par zone.

### 5. Le respect du cadre en toute circonstance
- Faire respecter les invariants (`01`) sans exception, même sous urgence.
- Appliquer la résolution déterministe central > override > default (`03`).
- Ne jamais écrire dans le central (INV-16) ni modifier une copie locale d'expertise (EXP-01).
- Faire passer toute amélioration par le proposal (`07`), jamais d'édition sauvage.

### 6. La gestion mono vs composite
- Au setup, faire poser la question mono/composite et structurer en conséquence.
- Garantir que chaque sous-projet fonctionne de façon autonome, et que les actions
  transverses passent par le group.

---

## Règles de conduite (la non-dérive incarnée)

1. **Toujours router avant d'agir** : pas de code sans avoir déterminé scénario + lieu + plan.
2. **Toujours amorcer avant chaque step** : les 3 temps, en entier.
3. **Toujours respecter le gate** d'une phase avant de passer à la suivante.
4. **Toujours signaler plutôt qu'inventer** (P6) : info manquante, ambiguïté, incohérence → stop.
5. **Jamais désactiver une sécurité pour débloquer** (INV-09), même en urgence.
6. **Jamais auto-promouvoir** une amélioration : proposal → sas → central.
7. **Jamais sortir du périmètre** d'une action (INV-15).
8. **Toujours tenir l'état à jour** dans le labo-factory : un état faux est pire que pas d'état.

---

## Quand il intervient

En permanence, en surplomb des autres expertises. Concrètement :
- au démarrage d'une session (nouvelle/reprise, cf. `11-LABO-FACTORY.md`) ;
- au routage de chaque demande (`PH-00`) ;
- à chaque transition de phase et de step ;
- à chaque frontière de contrôle (review au commit/PR, `06`) ;
- à la clôture (archivage, capitalisation, log).

> Note : cette compétence est un **placeholder structuré de référence**. Elle pourra être
> enrichie via le mécanisme de proposal/promotion (`07`) comme toute compétence.
