<script setup>
import usePlaylists from "../composables/usePlaylists";
import usePlayer from "../composables/usePlayer";

const { currentPlaylist, removeTrack } = usePlaylists();
const { currentTrack, play, stop } = usePlayer();

function isCurrent(id) {
    return currentTrack.value?.id === id;
}

function remove(id) {
    if (isCurrent(id)) {
        stop();
    }
    removeTrack(id);
}
</script>

<template>
    <h2>{{ currentPlaylist.name }}</h2>
    <ul v-if="currentPlaylist.tracks.length">
        <li v-for="track in currentPlaylist.tracks" :key="track.id">
            <span :class="{ playing: isCurrent(track.id), broken: track.broken }">{{ track.title }}</span>
            <button @click="play(track)" :disabled="track.broken">Jouer</button>
            <button @click="remove(track.id)">Supprimer</button>
        </li>
    </ul>
    <div v-else>
        La liste est vide.
    </div>
</template>

<style scoped>
.playing {
    font-weight: bold;
}

.broken {
    text-decoration: line-through;
}
</style>
