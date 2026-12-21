function calculate_rank(correct_answers) {
    const ranks = [
        [0, "F"],
        [3, "E"],
        [6, "D"],
        [8, "C"],
        [10, "B"],
        [12, "A"],
        [14, "S"],
        [15, "P"]
    ] 

    return ranks.find((limit) => correct_answers <= limit[0])?.[1]
}

function rank_colours(final_rank) {
    const ranks_colors = [
        ["F", "#FF00FF"],
        ["E", "#663399"],
        ["D", "#6495ED"],
        ["C", "#008000"],
        ["B", "#FF8C00"],
        ["A", "#FF0000"],
        ["S", "#C0C0C0"],
        ["P", "#FFD700"]
    ] 

    return ranks_colors.find((rank) => final_rank === rank[0])?.[1]
}


async function show_results() {
    let token = localStorage.getItem("token")
    let current_player = await getPlayerByUsername(token)
    console.log(current_player)

    const correct_answers = document.getElementById("correctAnswers") 
    const final_rank = document.getElementById("finalRank") 

    correct_answers.innerHTML = current_player.player.current_score

    let letter_rank = calculate_rank(parseInt(current_player.player.current_score))
    final_rank.textContent = letter_rank
    final_rank.style.color = rank_colours(letter_rank)

    await saveHighscore(current_player.player.id, current_player.player.current_score)
    console.log("Yipeeeeeeeeeee")
}

document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("restartResults").addEventListener("click", () => {
        showPage("home") 
    }) 

}) 