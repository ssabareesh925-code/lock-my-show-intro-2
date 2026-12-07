
/* =====================================================
   LOCK MY SHOW — CINEMATIC INTRO ENGINE
   Designed & Developed by Sabarish P
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const scenes = Array.from(document.querySelectorAll(".scene"));
    const nextButton = document.querySelector(".next-button");
    const progressBar = document.querySelector(".progress-bar");
    const soundButton = document.querySelector(".sound-control");
    const music = document.querySelector("#backgroundMusic");

    let currentScene = 0;
    let musicEnabled = false;

    // INITIALIZE INTRODUCTION
    function initializeIntro() {

        if (!scenes.length) {
            console.error("LOCK MY SHOW: No scenes found.");
            return;
        }

        scenes.forEach((scene, index) => {
            scene.classList.toggle("active", index === 0);
        });

        currentScene = 0;

        updateProgress();
        updateButton();
    }

    // UPDATE PROGRESS BAR
    function updateProgress() {

        if (!progressBar) return;

        const progress = scenes.length > 1
            ? (currentScene / (scenes.length - 1)) * 100
            : 100;

        progressBar.style.width = progress + "%";
    }

    // UPDATE NEXT BUTTON
    function updateButton() {

        if (!nextButton) return;

        if (currentScene === scenes.length - 1) {
            nextButton.textContent = "ENTER THE EXPERIENCE →";
        } else {
            nextButton.textContent = "CONTINUE →";
        }
    }

    // CINEMATIC SCENE TRANSITION
    function nextScene() {

        if (currentScene >= scenes.length - 1) {
            enterExperience();
            return;
        }

        scenes[currentScene].classList.remove("active");

        currentScene++;

        scenes[currentScene].classList.add("active");

        updateProgress();
        updateButton();

    }

    // PREVIOUS SCENE
    function previousScene() {

        if (currentScene <= 0) return;

        scenes[currentScene].classList.remove("active");

        currentScene--;

        scenes[currentScene].classList.add("active");

        updateProgress();
        updateButton();

    }

    // ENTER MAIN CINEMA WEBSITE
    function enterExperience() {

        const destination = document.body.dataset.destination || "movies.html";

        document.body.style.transition = "opacity 1.2s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = destination;
        }, 1200);

    }

    // NEXT BUTTON
    if (nextButton) {
        nextButton.addEventListener("click", nextScene);
    }

    // KEYBOARD CONTROLS
    document.addEventListener("keydown", (event) => {

        if (event.code === "ArrowRight" || event.code === "Space") {
            event.preventDefault();
            nextScene();
        }

        if (event.code === "ArrowLeft") {
            event.preventDefault();
            previousScene();
        }

    });

    // BACKGROUND MUSIC
    async function toggleMusic() {

        if (!music) {
            console.warn("LOCK MY SHOW: Background music not configured.");
            return;
        }

        try {

            if (!musicEnabled) {

                await music.play();

                musicEnabled = true;

                if (soundButton) {
                    soundButton.textContent = "♫ SOUND ON";
                }

            } else {

                music.pause();

                musicEnabled = false;

                if (soundButton) {
                    soundButton.textContent = "♫ SOUND OFF";
                }

            }

        } catch (error) {

            console.error("Music playback failed:", error);

        }

    }

    if (soundButton) {
        soundButton.addEventListener("click", toggleMusic);
    }

    // START
    initializeIntro();

});
