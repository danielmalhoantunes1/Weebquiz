// Shuffle function taken from https://stackoverflow.com/questions/15585216/how-to-randomly-generate-numbers-without-repetition-in-javascript
function shuffle(o) {
    for(var j, x, i = o.length; i; j = parseInt(Math.random() * i), x = o[--i], o[i] = o[j], o[j] = x);
    return o
};


document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("startGame").addEventListener("click", async (event)  => {

        let difficulty_1 = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])
        let difficulty_2 = shuffle([10, 11, 12, 13, 14, 15, 16, 17, 18])
        let difficulty_3 = shuffle([19, 20, 21, 22, 23, 24, 25, 26, 27])
        let difficulty_4 = shuffle([28, 29, 30, 31, 32, 33, 34, 35, 36])
        let difficulty_5 = shuffle([37, 38, 39, 40, 41, 42, 43, 44, 45])

        let tmp = difficulty_1.concat(difficulty_2, difficulty_3, difficulty_4, difficulty_5)
        let gameQuestions = []


        for (let i = 0; i < 45; i=i+9) {
            gameQuestions.push(tmp[i])
            gameQuestions.push(tmp[i+1])
            gameQuestions.push(tmp[i+2])
        }   

        localStorage.setItem("gameQuestions", gameQuestions)
        localStorage.setItem("currentQuestion", 0)
        let token = localStorage.getItem("token")

        const response = await setPlayerQuestions(token, gameQuestions)

        if (response.status !== "OK") {
            console.log("PQ")
            return
        }

        const response2 = await setPlayerProgress(token, 0, 0)

        if (response2.status !== "OK") {
            console.log("PQ")
            return
        }

        showPage("game")

    })

    document.getElementById("viewHighscores").addEventListener("click", () => {
        showPage("highscores")
        loadHighscores()
    })

})