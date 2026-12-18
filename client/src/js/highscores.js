
document.addEventListener("DOMContentLoaded", () => {

    const backToHomeButton = document.getElementById("backToHome");

    backToHomeButton.addEventListener("click", () => {
        showPage("home");
    });

});

// Load highscores from database
async function loadHighscores() {

    const highscoresList = document.getElementById("highscoresList");

    try {

        const highscores = await getAllHighscores();

        // Sort highscores from highest to lowest
        highscores.sort((a, b) => b.highscore - a.highscore);

        // Clear previous entries
        highscoresList.innerHTML = "";

        if (highscores.length === 0) {
            highscoresList.textContent = "No highscores available.";
            return;
        }

        highscores.forEach(highscore => {

            const entry = document.createElement("div");
            entry.classList.add("highscore-entry");

            const username = document.createElement("span");
            username.textContent = highscore.username;

            const score = document.createElement("span");
            score.textContent = `${highscore.highscore}/15`;

            entry.appendChild(username);
            entry.appendChild(score);

            highscoresList.appendChild(entry);

        });

    } catch (error) {
        console.error("Error loading highscores:", error);
        highscoresList.textContent = "Unable to load highscores.";
    }

}
