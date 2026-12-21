<script setup>
import AudioController from "./AudioController.vue";
import TrackList from "./TrackList.vue";
import AddTrackForm from "./AddTrackForm.vue";
</script>

<template>
    <RouterLink to="/playlists">Gérer les listes de lecture</RouterLink>
    <AudioController />
    <TrackList />
    <AddTrackForm />
</template>
