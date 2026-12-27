<script setup>
import { ref } from "vue";
import usePlaylists from "../composables/usePlaylists";

const { addTrack } = usePlaylists();

const mode = ref("link"); // "link" ou "file"
const title = ref("");
const url = ref("");
const fileInput = ref();

function getFileName(link) {
    const parts = link.split("/");
    return parts[parts.length - 1] || link;
}

function addLink() {
    if (url.value) {
        addTrack(title.value || getFileName(url.value), url.value, false);
        url.value = "";
        title.value = "";
    }
}

function addFile() {
    const file = fileInput.value.files[0];
    if (file) {
        addTrack(title.value || file.name, URL.createObjectURL(file), true);
        fileInput.value.value = "";
        title.value = "";
    }
}

function add() {
    if (mode.value === "link") {
        addLink();
    } else {
        addFile();
    }
}
</script>

<template>
    <div>
        <label for="track-mode">Ajouter par</label>
        <select id="track-mode" v-model="mode">
            <option value="link">Lien</option>
            <option value="file">Fichier</option>
        </select>
    </div>
    <div v-if="mode === 'link'">
        <label for="track-url">Lien</label>
        <input id="track-url" v-model.trim="url" @keyup.enter="add" />
    </div>
    <div v-else>
        <label for="track-file">Fichier</label>
        <input id="track-file" ref="fileInput" type="file" />
    </div>
    <div>
        <label for="track-title">Intitulé (optionnel)</label>
        <input id="track-title" v-model.trim="title" @keyup.enter="add" />
        <button @click="add">Ajouter</button>
    </div>
</template>
