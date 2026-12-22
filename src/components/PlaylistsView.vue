<script setup>
import PlaylistList from "./PlaylistList.vue";
import AddPlaylistForm from "./AddPlaylistForm.vue";
</script>

<template>
    <RouterLink to="/">Retour à la liste musicale</RouterLink>
    <PlaylistList />
    <AddPlaylistForm />
</template>
