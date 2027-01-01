# CloudOps Manager — Premium UI

Cette version reprend la structure Next.js de la version Claude et améliore l'interface : navigation latérale responsive, dashboard premium, graphiques CPU/RAM/stockage, cartes KPI, santé des serveurs, activités, projets, alertes, vues de gestion et préférences de thème.

## Installation

1. Arrêter le serveur de développement (`Ctrl + C`).
2. Faire une copie de sauvegarde du dossier `frontend` actuel.
3. Copier le contenu de ce dossier `frontend` dans le dossier `frontend` du projet.
4. Depuis `frontend`, exécuter `npm install`, puis `npm run build`.
5. Si le build réussit, exécuter `npm run dev` et ouvrir `http://localhost:3000/dashboard`.

## État fonctionnel

- Navigation, recherche locale, raccourci `Ctrl/Cmd + K`, thème sombre/clair mémorisé localement et menu mobile fonctionnent côté interface.
- L'ajout sur les pages de gestion ajoute une ligne en mémoire dans l'interface uniquement.
- Les données du dashboard, des serveurs et des tableaux sont des exemples statiques. Les graphiques sont des données de démonstration.
- Aucun endpoint NestJS, authentification JWT, contrôle réel des rôles ou persistance PostgreSQL n'est encore branché.

Cette interface est une base frontend de démonstration, pas une application métier intégrée terminée.
