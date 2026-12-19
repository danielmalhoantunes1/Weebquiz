async function game_start(){
    let token = localStorage.getItem("token")
    let current_player = await getPlayerByUsername(token);

    console.log(current_player)
}

document.addEventListener("DOMContentLoaded", async (event)  => {

    document.getElementById("restartGame").addEventListener("click", () => {

        showPage("home");
    });

});