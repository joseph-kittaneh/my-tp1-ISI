<script setup>
import usePlayer from "../composables/usePlayer";

const {
    currentTrack,
    isPlaying,
    progress,
    repeatMode,
    togglePause,
    seek,
} = usePlayer();

function clickProgress(event) {
    seek(event.offsetX / event.target.offsetWidth);
}
</script>

<template>
    <div v-if="currentTrack">
        <div>{{ currentTrack.title }}</div>
        <progress :value="progress" @click="clickProgress"></progress>
        <button @click="togglePause">{{ isPlaying ? "Pause" : "Reprendre" }}</button>
    </div>
    <div>
        <label for="repeat-mode">Répétition</label>
        <select id="repeat-mode" v-model="repeatMode">
            <option value="list">Liste</option>
            <option value="track">Titre</option>
            <option value="none">Aucun</option>
        </select>
    </div>
</template>
