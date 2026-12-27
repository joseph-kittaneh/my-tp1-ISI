<script setup>
import { onMounted } from "vue";
import usePlaylists from "./composables/usePlaylists";
import usePlayer from "./composables/usePlayer";

const { load } = usePlaylists();
const {
    audio,
    repeatMode,
    updateState,
    playNext,
    skipBroken,
} = usePlayer();

onMounted(load);
</script>

<template>
    <h1>Boîte musicale</h1>
    <audio
        ref="audio"
        autoplay
        :loop="repeatMode === 'track'"
        @play="updateState"
        @pause="updateState"
        @timeupdate="updateState"
        @ended="playNext"
        @error="skipBroken"
    ></audio>
    <RouterView />
</template>
