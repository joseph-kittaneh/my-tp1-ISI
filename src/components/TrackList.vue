<script setup>
import usePlaylists from "../composables/usePlaylists";

const {
    currentPlaylist,
    currentTrack,
    playTrack,
    removeTrack,
} = usePlaylists();

function isCurrent(id) {
    return currentTrack.value?.id === id;
}
</script>

<template>
    <h2>{{ currentPlaylist.name }}</h2>
    <ul v-if="currentPlaylist.tracks.length">
        <li v-for="track in currentPlaylist.tracks" :key="track.id">
            <span :class="{ playing: isCurrent(track.id), broken: track.broken }">
                {{ track.title }}
            </span>
            <button @click="playTrack(track)" :disabled="track.broken">Jouer</button>
            <button @click="removeTrack(track.id)">Supprimer</button>
        </li>
    </ul>
    <div v-else>
        La liste de lecture est vide.
    </div>
</template>