import { ref, computed, readonly } from "vue";


let lastPlaylistId = 1;
let lastTrackId = 0;

const playlists = ref([
    {
        id: 0,
        name: "Ma liste de lecture",
        tracks: [],
    },
]);

const currentPlaylistId = ref(0);
const audioRef = ref(null);
const currentTrackId = ref(null);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const repeatMode = ref("list"); 

const currentPlaylist = computed(() => {
    return playlists.value.find(p => p.id === currentPlaylistId.value) || playlists.value[0];
});

const currentTrack = computed(() => {
    if (!currentPlaylist.value) return null;
    return currentPlaylist.value.tracks.find(t => t.id === currentTrackId.value) || null;
});




function stopPlayback() {
    if (audioRef.value) {
        audioRef.value.pause();
        audioRef.value.removeAttribute("src");
        audioRef.value.load();
    }
    currentTrackId.value = null;
    isPlaying.value = false;
    currentTime.value = 0;
    duration.value = 0;
}

function playTrack(track) {
    if (!track || track.broken || !audioRef.value) return;

    currentTrackId.value = track.id;
    currentTime.value = 0;
    audioRef.value.src = track.url;
    audioRef.value.play()
        .then(() => {
            isPlaying.value = true;
        })
        .catch(() => {
            handleTrackError();
        });
}

function togglePlayPause() {
    if (!audioRef.value || !currentTrack.value) return;

    if (isPlaying.value) {
        audioRef.value.pause();
        isPlaying.value = false;
    } else {
        audioRef.value.play()
            .then(() => {
                isPlaying.value = true;
            })
            .catch(() => {
                handleTrackError();
            });
    }
}

function setRepeatMode(mode) {
    repeatMode.value = mode;
}

function seek(ratio) {
    if (!audioRef.value || !Number.isFinite(duration.value) || duration.value <= 0) return;
    audioRef.value.currentTime = ratio * duration.value;
    currentTime.value = audioRef.value.currentTime;
}

function onTimeUpdate() {
    if (audioRef.value) {
        currentTime.value = audioRef.value.currentTime;
    }
}

function onLoadedMetadata() {
    if (audioRef.value) {
        duration.value = Number.isFinite(audioRef.value.duration) ? audioRef.value.duration : 0;
    }
}

function playNextTrack() {
    const tracks = currentPlaylist.value ? currentPlaylist.value.tracks : [];
    if (tracks.length === 0) {
        stopPlayback();
        return;
    }

    const currentIndex = tracks.findIndex(t => t.id === currentTrackId.value);

    for (let i = currentIndex + 1; i < tracks.length; i++) {
        if (!tracks[i].broken) {
            playTrack(tracks[i]);
            return;
        }
    }

    if (repeatMode.value === "list") {
        for (let i = 0; i <= currentIndex; i++) {
            if (!tracks[i].broken) {
                playTrack(tracks[i]);
                return;
            }
        }
    }

    stopPlayback();
}

function onTrackEnded() {
    if (repeatMode.value === "track") {
        if (audioRef.value && currentTrack.value && !currentTrack.value.broken) {
            audioRef.value.currentTime = 0;
            audioRef.value.play();
        }
        return;
    }
    playNextTrack();
}

function handleTrackError() {
    const track = currentTrack.value;
    if (!track || track.broken) return;

    track.broken = true;
    isPlaying.value = false;
    playNextTrack();
}

function addTrack(title, url, isFile) {
    if (!currentPlaylist.value) return;

    const newTrack = {
        id: lastTrackId++,
        title,
        url,
        isFile,
        broken: false,
    };
    currentPlaylist.value.tracks = [...currentPlaylist.value.tracks, newTrack];

    if (!isFile) {
        savePlaylists();
    }
}

function removeTrack(id) {
    if (!currentPlaylist.value) return;

    const track = currentPlaylist.value.tracks.find(t => t.id === id);
    if (currentTrackId.value === id) {
        stopPlayback();
    }
    if (track?.isFile) {
        URL.revokeObjectURL(track.url);
    }

    currentPlaylist.value.tracks = currentPlaylist.value.tracks.filter(t => t.id !== id);
    savePlaylists();
}

function createPlaylist(name) {
    const newPlaylist = {
        id: lastPlaylistId++,
        name,
        tracks: [],
    };
    playlists.value = [...playlists.value, newPlaylist];
    savePlaylists();
}

function selectPlaylist(id) {
    if (currentPlaylistId.value !== id) {
        stopPlayback();
        currentPlaylistId.value = id;
    }
}

function deletePlaylist(id) {
    if (id === currentPlaylistId.value) return;

    const playlist = playlists.value.find(p => p.id === id);
    if (playlist) {
        for (const track of playlist.tracks) {
            if (track.isFile) {
                URL.revokeObjectURL(track.url);
            }
        }
    }

    playlists.value = playlists.value.filter(p => p.id !== id);
    savePlaylists();
}

export default function usePlaylists() {
    return {
        playlists: readonly(playlists),
        currentPlaylistId: readonly(currentPlaylistId),
        currentPlaylist,
        audioRef,
        currentTrack,
        isPlaying: readonly(isPlaying),
        currentTime: readonly(currentTime),
        duration: readonly(duration),
        repeatMode: readonly(repeatMode),
        loadPlaylists,
        playTrack,
        togglePlayPause,
        setRepeatMode,
        seek,
        onTimeUpdate,
        onLoadedMetadata,
        onTrackEnded,
        handleTrackError,
        addTrack,
        removeTrack,
        createPlaylist,
        selectPlaylist,
        deletePlaylist,
    };
}