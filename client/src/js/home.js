document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("startGame").addEventListener("click", () => {
        // Next page will be the quiz
        // window.location.href = "quiz.html";
        showPage("game");

    });

    document.getElementById("viewHighscores").addEventListener("click", () => {
        showPage("highscores");
        loadHighscores();
    });

})