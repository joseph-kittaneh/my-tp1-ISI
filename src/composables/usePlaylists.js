import { ref, computed, readonly } from "vue";

let lastId = 1;

const playlists = ref([{ id: 0, name: "Ma liste", tracks: [] }]);
const currentId = ref(0);
const currentPlaylist = computed(() => playlists.value.find(p => p.id === currentId.value));

function addPlaylist(name) {
    const newPlaylist = {
        id: lastId++,
        name,
        tracks: [],
    };
    playlists.value = [...playlists.value, newPlaylist];
}

function removePlaylist(id) {
    playlists.value = playlists.value.filter(p => p.id !== id);
}

function selectPlaylist(id) {
    currentId.value = id;
}

function addTrack(title, url) {
    const newTrack = {
        id: lastId++,
        title,
        url,
        broken: false,
    };
    currentPlaylist.value.tracks = [...currentPlaylist.value.tracks, newTrack];
}

function removeTrack(id) {
    currentPlaylist.value.tracks = currentPlaylist.value.tracks.filter(t => t.id !== id);
}

function markBroken(id) {
    const track = currentPlaylist.value.tracks.find(t => t.id === id);
    if (track) {
        track.broken = true;
    }
}

export default function usePlaylists() {
    return {
        playlists: readonly(playlists),
        currentPlaylist: readonly(currentPlaylist),
        addPlaylist,
        removePlaylist,
        selectPlaylist,
        addTrack,
        removeTrack,
        markBroken,
    };
}