# Compte Rendu TP Jukebox

## Groupe
- Joseph Kittaneh
- Joany Hache
- Ahmed Mohamed Saghire

## Choix de conception et de réalisation

### Architecture
Nous avons repris l'organisation du TD todo-list : vues dans `src/components/*View.vue`, état partagé dans `src/composables/`, routes dans `src/router.js`.

- `PlaylistView.vue` (`/`) : `AudioController.vue`, `TrackList.vue` et `AddTrackForm.vue`.
- `PlaylistsView.vue` (`/playlists`) : `PlaylistList.vue` et `AddPlaylistForm.vue`.

### Deux composables
- `usePlaylists.js` gère les données : listes, liste sélectionnée, ajout et suppression de titres, titres défectueux.
- `usePlayer.js` gère la lecture : élément `<audio>`, lecture et pause, progression, mode de répétition, titre suivant.

Dans une première version, tout était dans `usePlaylists.js`. Nous avons séparé les deux rôles pour avoir des fichiers plus courts et plus lisibles. Les états sont exposés en `readonly()`, sauf `repeatMode` (modifié par `v-model` sur le `<select>`) et `audio` (rempli par `ref="audio"`).

### L'élément `<audio>`
Il est placé dans `App.vue`, en dehors de `<RouterView />` et sans `controls` : la musique continue quand on change de vue.
- `autoplay` lance la lecture dès que `src` change.
- `:loop="repeatMode === 'track'"` gère le mode Titre.
- `<progress>` utilise sa plage par défaut, de 0 à 1.
- Le titre suivant est le premier titre non défectueux dont l'id est plus grand que celui du titre en cours. Les id augmentent à chaque ajout, donc ils suivent l'ordre de la liste.

## Difficultés rencontrées
- **Organisation du projet :** le dépôt modèle ne contenait que `server/`. Nous avions d'abord mis nos fichiers Vue dans `server/src/`, d'où l'erreur `Failed to load url /src/main.js` et une page blanche. Le frontend est maintenant dans `src/` à la racine.
- **Durée inconnue :** `audio.duration` vaut `NaN` tant que le fichier n'est pas chargé. Nous utilisons `|| 0` dans `updateState()` et un test dans `seek()`.
- **Titres défectueux :** dans une première version, une erreur était traitée deux fois (par `@error` et par le rejet de `play()`), et le titre suivant était barré à tort. Maintenant, seul `@error` appelle `skipBroken()`, qui marque le titre puis passe au suivant.
- **Fichiers locaux :** `URL.createObjectURL(file)` crée un lien `blob:` valable seulement pendant la session. Ces titres ne sont donc pas envoyés au serveur.
- **Branches Git :** lors de la séparation entre les branches `main` et `extension`, nous avions laissé `loadPlaylists` dans le `return`, d'où une `ReferenceError`. La console du navigateur (F12) nous a permis de la trouver.


## Extensions réalisées
Branche : `extension`

- Le serveur se lance avec `npm start` dans `server/` (le script `dev` cité dans le sujet n'existe pas).
- Au chargement (`onMounted` dans `App.vue`), un GET restaure les listes, la liste sélectionnée et le compteur `lastId`.
- À chaque modification (liste créée, supprimée ou sélectionnée, titre ajouté, supprimé ou défectueux), un POST avec `Content-Type: application/json` envoie les données.
- Seuls les titres ajoutés par lien sont sauvegardés : les titres `isFile` sont filtrés.
