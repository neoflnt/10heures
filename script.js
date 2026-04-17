const audio = new Audio();
const mainPlayBtn = document.getElementById('mainPlayBtn');
const playIcon = document.getElementById('playIcon');
const cards = document.querySelectorAll('.nft-card');
const progressBar = document.getElementById('prog');

// Gestion du clic sur les sons
cards.forEach(card => {
    card.addEventListener('click', () => {
        const song = card.getAttribute('data-audio');
        const title = card.getAttribute('data-title');
        const artist = card.getAttribute('data-artist');
        const img = card.getAttribute('data-img');

        audio.src = song;
        document.getElementById('p-title').innerText = title;
        document.getElementById('p-artist').innerText = artist;
        document.getElementById('p-img').src = img;

        audio.play();
        updateIcon(true);
    });
});

// Play / Pause
mainPlayBtn.addEventListener('click', () => {
    if (!audio.src) return;
    if (audio.paused) {
        audio.play();
        updateIcon(true);
    } else {
        audio.pause();
        updateIcon(false);
    }
});

// Update de l'icône (Play ou Pause)
function updateIcon(isPlaying) {
    if (isPlaying) {
        playIcon.setAttribute('d', 'M6 19h4V5H6v14zm8-14v14h4V5h-4z'); // Pause
    } else {
        playIcon.setAttribute('d', 'M8 5v14l11-7z'); // Play
    }
}

// Barre de progression
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressBar.style.width = percent + "%";
        
        // Bonus : Update du chrono
        document.getElementById('currentTime').innerText = formatTime(audio.currentTime);
        document.getElementById('duration').innerText = formatTime(audio.duration);
    }
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return min + ":" + (sec < 10 ? '0' : '') + sec;
}