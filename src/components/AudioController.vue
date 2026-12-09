<script setup>
import usePlaylists from "../composables/usePlaylists";

const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    repeatMode,
    togglePlayPause,
    setRepeatMode,
    seek,
} = usePlaylists();

function onProgressClick(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    seek(Math.max(0, Math.min(1, ratio)));
}
</script>

<template>
    <div>
        <div v-if="currentTrack">
            <div>En cours : <strong>{{ currentTrack.title }}</strong></div>
            <progress
                :value="currentTime"
                :max="duration || 100"
                @click="onProgressClick"
            ></progress>
            <button @click="togglePlayPause">
                {{ isPlaying ? "Pause" : "Reprendre" }}
            </button>
        </div>
        <div v-else>
            Aucun titre en cours de lecture.
        </div>

        <div>
            <label for="repeat-mode">Répétition</label>
            <select
                id="repeat-mode"
                :value="repeatMode"
                @change="setRepeatMode($event.target.value)"
            >
                <option value="list">Liste</option>
                <option value="track">Titre</option>
                <option value="none">Aucun</option>
            </select>
        </div>
    </div>
</template>