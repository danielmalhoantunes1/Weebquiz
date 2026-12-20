async function game_start(){
    let gameQuestions = localStorage.getItem("gameQuestions")
    let currentQuestion = localStorage.getItem("currentQuestion")

    //let token = localStorage.getItem("token")
    //let current_player = await getPlayerByUsername(token)

    //console.log(current_player.player)

    document.getElementById("questionNumber").innerHTML = "QUESTION " +  (currentQuestion + 1) +":"

    console.log(gameQuestions)

    console.log(currentQuestion)

    console.log(gameQuestions[currentQuestion])

    let question = await getQuestionById(gameQuestions[currentQuestion])

    console.log(question)


}

document.addEventListener("DOMContentLoaded", async (event)  => {

    document.getElementById("restartGame").addEventListener("click", () => {

        showPage("home")
    })

})