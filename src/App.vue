<script setup>
import { onMounted } from "vue";
import usePlaylists from "./composables/usePlaylists";

const {
    audioRef,
    onTimeUpdate,
    onLoadedMetadata,
    onTrackEnded,
    handleTrackError,
} = usePlaylists();

</script>

<template>
    <h1>Boîte musicale</h1>
    <audio
        ref="audioRef"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
        @ended="onTrackEnded"
        @error="handleTrackError"
    ></audio>
    <RouterView />
</template>