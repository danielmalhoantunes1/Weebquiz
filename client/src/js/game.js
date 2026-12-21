async function game_start(){
    let game_questions = JSON.parse(localStorage.getItem("game_questions"))
    let current_question = localStorage.getItem("current_question")

    if(current_question === "15"){
        showPage("results")
        return
    }

    let question_number = parseInt(current_question) + 1
    document.getElementById("questionNumber").innerHTML = "QUESTION " + question_number +":"

    let question = await getQuestionById(parseInt(game_questions[current_question]))

    let img = await getImage(question.question.image)

    document.getElementById("questionText").innerHTML = question.question.question
    document.getElementById("questionImage").src = "data:image/png;base64," + img.image

    document.getElementById("Button0").textContent = question.question.options[0]
    document.getElementById("Button1").textContent = question.question.options[1]
    document.getElementById("Button2").textContent = question.question.options[2]

    localStorage.setItem("correct_answer", question.question.correct_answer)
}

document.addEventListener("DOMContentLoaded", async (event)  => {

    document.getElementById("restartGame").addEventListener("click", () => {
        showPage("home")
    })

    document.getElementById("Button0").addEventListener("click", async () => {
        let correct_answer = localStorage.getItem("correct_answer")
        let token = localStorage.getItem("token")
        let current_player = await getPlayerByUsername(token)

        if (document.getElementById("Button0").textContent === correct_answer){
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score + 1)
        }else{
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score)
        }

        localStorage.setItem("current_question", parseInt(current_player.player.current_question + 1))
        game_start()
    })


    document.getElementById("Button1").addEventListener("click", async () => {
        let correct_answer = localStorage.getItem("correct_answer")
        let token = localStorage.getItem("token")
        let current_player = await getPlayerByUsername(token)

        if (document.getElementById("Button1").textContent === correct_answer){
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score + 1)
        }else{
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score)
        }

        localStorage.setItem("current_question", current_player.player.current_question + 1)
        game_start()
    })

    
    document.getElementById("Button2").addEventListener("click", async () => {
        let correct_answer = localStorage.getItem("correct_answer")
        let token = localStorage.getItem("token")
        let current_player = await getPlayerByUsername(token)

        if (document.getElementById("Button2").textContent === correct_answer){
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score + 1)
        }else{
            await setPlayerProgress(token, current_player.player.current_question + 1, current_player.player.current_score)
        }

        localStorage.setItem("current_question", current_player.player.current_question + 1)
        game_start()
    })
})