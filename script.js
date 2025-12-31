// Open Invitation & Play Music Logic
const cover = document.getElementById('welcome-cover');
const openBtn = document.getElementById('btn-open');
const musicControl = document.getElementById('music-control');
const nav = document.getElementById('main-nav');
const music = document.getElementById("wedding-music");
const playBtn = document.getElementById("play-pause-btn");
const icon = playBtn.querySelector("i");
let isPlaying = false;

openBtn.addEventListener('click', () => {
    // Hide Cover
    cover.classList.add('open');

    // Show Nav & Music Control
    setTimeout(() => {
        musicControl.style.display = 'block';
        nav.style.opacity = '1';
        nav.style.pointerEvents = 'all';
    }, 500); // slight delay after cover moves

    // Play Music
    music.play().then(() => {
        isPlaying = true;
        playBtn.classList.add("playing");
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
    }).catch(err => {
        console.log("Auto-play blocked, user interaction needed.");
    });
});


AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Countdown Timer
const weddingDate = new Date("May 25, 2026 09:00:00").getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown-container").innerHTML = "<h3>The Party Has Started! 🎉</h3>";
    }
}, 1000);

// Music Player Logic
// (Variables already declared at top)

playBtn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        icon.classList.remove("fa-pause");
        icon.classList.add("fa-play");
        playBtn.classList.remove("playing");
    } else {
        music.play();
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
        playBtn.classList.add("playing");
    }
    isPlaying = !isPlaying;
});

// Note: Browsers block autoplay. We can try to play on the first user interaction scroll/click if desired,
// but manual toggle is safer UX.
document.body.addEventListener('click', function () {
    // Optional: Auto-play on first click anywhere (uncomment if desired)
    // if (!isPlaying) {
    //     music.play();
    //     isPlaying = true;
    //     playBtn.classList.add("playing");
    //     icon.classList.remove("fa-play");
    //     icon.classList.add("fa-pause");
    // }
}, { once: true });

// RSVP Form Handle
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const status = document.getElementById("status").value;

    if (status === 'yes') {
        alert(`Yay! Can't wait to see you, ${name}! 🎉`);
    } else {
        alert(`Aww, we'll miss you, ${name}. Thanks for letting us know! ❤️`);
    }

    // Here you would typically send data to a backend (Google Sheets, Firebase, etc.)
    this.reset();
});

// Smooth Scroll for Nav Links (Optional, CSS scroll-behavior usually handles it)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
