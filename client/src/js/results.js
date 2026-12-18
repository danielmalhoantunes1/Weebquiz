
function calculateRank(correctAnswers) {
    const ranks = [
        [0, "F"],
        [3, "E"],
        [6, "D"],
        [8, "C"],
        [10, "B"],
        [12, "A"],
        [14, "S"],
        [15, "P"]
    ];

    return ranks.find(([limit]) => correctAnswers <= limit)?.[1];
}


function showResults(correctAnswers) {

    const correctAnswersElement =
        document.getElementById("correctAnswers");

    const finalRankElement =
        document.getElementById("finalRank");

    correctAnswersElement.textContent =
        `${correctAnswers}`;

    finalRankElement.textContent =
        calculateRank(correctAnswers);
}

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("restartResults").addEventListener("click", () => {
        showPage("home");
    });

});