const songs = [
    {
        title: "Arz Kiya Hai",
        artist: "Anuv Jain",
        file: "songs/02 - arz-kiya-hai-coke-studio-bharat.mp3"
    },
    {
        title: "Kaahe Mose",
        artist: "Garvit Soni, Priyanshi",
        file: "songs/Kaahe Mose - PagaliWorld.mp3"
    },
    {
        title: "Ae Ajnabee",
        artist: "Aditya Rikhari",
        file: "songs/Ae Ajnabee Coke Studio Bharat - djworld.mp3"
    },
    {
        title: "Kaamil",
        artist: "Kausar Munir",
        file: "songs/Kaamil Kausar Munir 320 Kbps.mp3"
    },
    {
        title: "Tu Bin Bataye",
        artist: "A.R. Rahman",
        file: "songs/Tu Bin Bataye Rang De Basanti 320 Kbps.mp3"
    }
];

let currentSong = 0;

const audio = new Audio();

const playButton = document.querySelector(".play-button");
const progress = document.querySelector(".progress");

const timeElements = document.querySelectorAll(".time span");

const songTitle = document.querySelector(".song-info h2");
const songArtist = document.querySelector(".song-info p");

const controls = document.querySelectorAll(".controls button");
const previousButton = controls[0];
const nextButton = controls[2];




function loadSong(index, autoPlay = false) {

    currentSong = index;

    const song = songs[currentSong];

    audio.src = song.file;

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    progress.style.width = "0%";

    timeElements[0].textContent = "0:00";
    timeElements[1].textContent = "0:00";

    if (autoPlay) {
        audio.play();
        playButton.textContent = "❚❚";
    } else {
        playButton.textContent = "▶";
    }
}


// PLAY / PAUSE
playButton.addEventListener("click", () => {

    if (audio.paused) {
        audio.play();
        playButton.textContent = "❚❚";
    } else {
        audio.pause();
        playButton.textContent = "▶";
    }

});


// NEXT
nextButton.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong, true);

});


// PREVIOUS
previousButton.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong, true);

});


// PLAYLIST
const songList = document.querySelector(".song-list");

songList.addEventListener("click", (event) => {

    const button = event.target.closest(".song-item");

    if (!button) return;

    const index = Number(button.dataset.song);

    loadSong(index, true);

});

// PROGRESS BAR
audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.style.width = percentage + "%";

    timeElements[0].textContent =
        formatTime(audio.currentTime);

    timeElements[1].textContent =
        formatTime(audio.duration);

});


// WHEN SONG FINISHES → PLAY NEXT
audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong, true);

});


function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;

}


// LOAD FIRST SONG
loadSong(0);