<script setup>
import usePlayer from "./composables/usePlayer";

const {
    audio,
    repeatMode,
    updateState,
    playNext,
    skipBroken,
} = usePlayer();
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