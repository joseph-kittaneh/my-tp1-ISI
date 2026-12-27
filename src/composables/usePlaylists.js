import { ref, computed, readonly } from "vue";

const SERVER_URL = "http://localhost:8082/";

let lastId = 1;

const playlists = ref([{ id: 0, name: "Ma liste", tracks: [] }]);
const currentId = ref(0);
const currentPlaylist = computed(() => playlists.value.find(p => p.id === currentId.value));

function load() {
    fetch(SERVER_URL)
        .then(response => response.json())
        .then(data => {
            // au premier lancement, le serveur n'a encore rien sauvegardé
            if (data.playlists) {
                lastId = data.lastId;
                playlists.value = data.playlists;
                currentId.value = data.currentId;
            }
        });
}

function save() {
    const savedPlaylists = [];
    for (const playlist of playlists.value) {
        savedPlaylists.push({
            id: playlist.id,
            name: playlist.name,
            tracks: playlist.tracks.filter(t => !t.isFile),
        });
    }
    fetch(SERVER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            lastId,
            currentId: currentId.value,
            playlists: savedPlaylists,
        }),
    });
}

function addPlaylist(name) {
    const newPlaylist = {
        id: lastId++,
        name,
        tracks: [],
    };
    playlists.value = [...playlists.value, newPlaylist];
    save();
}

function removePlaylist(id) {
    playlists.value = playlists.value.filter(p => p.id !== id);
    save();
}

function selectPlaylist(id) {
    currentId.value = id;
    save();
}

function addTrack(title, url, isFile) {
    const newTrack = {
        id: lastId++,
        title,
        url,
        isFile,
        broken: false,
    };
    currentPlaylist.value.tracks = [...currentPlaylist.value.tracks, newTrack];
    save();
}

function removeTrack(id) {
    currentPlaylist.value.tracks = currentPlaylist.value.tracks.filter(t => t.id !== id);
    save();
}

function markBroken(id) {
    const track = currentPlaylist.value.tracks.find(t => t.id === id);
    if (track) {
        track.broken = true;
        save();
    }
}

export default function usePlaylists() {
    return {
        playlists: readonly(playlists),
        currentPlaylist: readonly(currentPlaylist),
        load,
        addPlaylist,
        removePlaylist,
        selectPlaylist,
        addTrack,
        removeTrack,
        markBroken,
    };
}
