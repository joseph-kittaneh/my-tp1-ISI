<script setup>
import { useRouter } from "vue-router";
import usePlaylists from "../composables/usePlaylists";
import usePlayer from "../composables/usePlayer";

const router = useRouter();
const { playlists, currentPlaylist, removePlaylist, selectPlaylist } = usePlaylists();
const { stop } = usePlayer();

function isCurrent(id) {
    return currentPlaylist.value.id === id;
}

function select(id) {
    if (!isCurrent(id)) {
        stop();
        selectPlaylist(id);
    }
    router.push("/");
}
</script>

<template>
    <ul>
        <li v-for="playlist in playlists" :key="playlist.id">
            <span>{{ playlist.name }} ({{ playlist.tracks.length }})</span>
            <button @click="select(playlist.id)">Sélectionner</button>
            <button @click="removePlaylist(playlist.id)" :disabled="isCurrent(playlist.id)">Supprimer</button>
        </li>
    </ul>
</template>
