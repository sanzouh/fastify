# Fastify Blog Demo

Petit projet Node.js créé pour apprendre à rendre des pages dynamiques avec Fastify et EJS.

## Ce que fait l'application

- Lit une base de données SQLite locale (`db/fastify-sqlite.db`)
- Affiche la liste des posts sur la page d'accueil `/`
- Affiche le détail d'un post sur `/posts/:id`
- Sert des fichiers statiques depuis `public/`
- Rend les pages côté serveur avec des templates EJS

## Comment Fastify et EJS communiquent

- `src/server.js` configure `@fastify/view` avec `ejs` comme moteur de template.
- Pour chaque route, Fastify appelle `reply.view(...)` avec le chemin du template et les données.
- Exemple :
  - `/` utilise `reply.view("templates/index.ejs", { posts })`
  - `/posts/:id` utilise `reply.view("templates/post-detail.ejs", { post })`
- Le moteur EJS reçoit ces objets (`posts` ou `post`) et les injecte dans le template.
- Le template génère du HTML côté serveur, puis Fastify renvoie ce HTML au navigateur.

## Objectif pédagogique

Ce projet est conçu principalement pour apprendre :

- la configuration de Fastify avec un moteur de vues EJS
- la liaison entre données SQLite et rendu de templates
- la notion de rendu côté serveur (SSR) plutôt que d'API JSON

## Installation

```bash
git clone origin https://github.com/sanzouh/fastify.git
cd fastify
npm install
```

## Lancer

```bash
npm run dev
```

Puis ouvrir :

```
http://localhost:3000
```

## Structure rapide

- `src/server.js` : serveur Fastify, routes et rendu des templates
- `src/database.js` : connexion à SQLite
- `templates/` : vues EJS pour la liste et le détail des posts
- `public/` : assets statiques (CSS, etc.)
- `db/fastify-sqlite.db` : base de données des articles
