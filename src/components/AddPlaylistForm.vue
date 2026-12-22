<script setup>
import { ref } from "vue";
import usePlaylists from "../composables/usePlaylists";

const { addPlaylist } = usePlaylists();

const name = ref("");

function add() {
    if (name.value) {
        addPlaylist(name.value);
        name.value = "";
    }
}
</script>

<template>
    <div>
        <label for="playlist-name">Nouvelle liste</label>
        <input id="playlist-name" v-model.trim="name" @keyup.enter="add" />
        <button @click="add">Créer</button>
    </div>
</template>
