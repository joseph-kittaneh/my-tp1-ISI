import { ref, readonly } from "vue";
import usePlaylists from "./usePlaylists";

const { currentPlaylist, markBroken } = usePlaylists();

const audio = ref();            // l'élément <audio> de App.vue
const currentTrack = ref();
const isPlaying = ref(false);
const progress = ref(0);        // entre 0 et 1
const repeatMode = ref("list"); // "list", "track" ou "none"

function play(track) {
    currentTrack.value = track;
    audio.value.src = track.url; // la lecture démarre seule grâce à autoplay
}

function stop() {
    audio.value.pause();
    currentTrack.value = undefined;
}

function togglePause() {
    if (isPlaying.value) {
        audio.value.pause();
    } else {
        audio.value.play();
    }
}

function seek(position) {
    if (audio.value.duration) {
        audio.value.currentTime = position * audio.value.duration;
    }
}

// Les titres sont rangés par id croissant : le suivant est le premier id plus grand
function playNext() {
    const tracks = currentPlaylist.value.tracks.filter(t => !t.broken);
    let next = tracks.find(t => t.id > currentTrack.value.id);
    if (!next && repeatMode.value !== "none") {
        next = tracks[0];
    }
    if (next) {
        play(next);
    } else {
        stop();
    }
}

function skipBroken() {
    if (currentTrack.value) {
        markBroken(currentTrack.value.id);
        playNext();
    }
}

function updateState() {
    isPlaying.value = !audio.value.paused;
    // la durée vaut NaN tant que le fichier n'est pas chargé
    progress.value = audio.value.currentTime / audio.value.duration || 0;
}

export default function usePlayer() {
    return {
        audio,
        repeatMode,
        currentTrack: readonly(currentTrack),
        isPlaying: readonly(isPlaying),
        progress: readonly(progress),
        play,
        stop,
        togglePause,
        seek,
        playNext,
        skipBroken,
        updateState,
    };
}
