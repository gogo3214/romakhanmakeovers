// music.js
document.addEventListener("DOMContentLoaded", function () {
    if (!window.bgMusic) {
        window.bgMusic = new Audio("soft-music.mp3"); // Change to your music filename
        window.bgMusic.volume = 0.2; // Soft volume
        window.bgMusic.loop = true;

        // Start after user clicks/taps (mobile friendly)
        document.addEventListener("click", function () {
            window.bgMusic.play();
        }, { once: true });
    }
});
