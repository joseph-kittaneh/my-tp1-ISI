import PlaylistView from "./components/PlaylistView.vue";
import PlaylistsView from "./components/PlaylistsView.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    { path: "/", component: PlaylistView },
    { path: "/playlists", component: PlaylistsView },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});