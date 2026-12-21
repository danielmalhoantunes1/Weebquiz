pages = {
    login: {
        class: "login-page"
    },
    register: {
        class: "register-page"
    },
    home: {
        class: "home-page"
    },
    game: {
        class: "game-page",
        function: game_start
    },
    results: {
        class: "results-page",
        function: show_results
    },
    highscores: {
        class: "highscores-page",
        function: loadHighscores
    }
}

let activePage = undefined

function showPage(page) {
    if (activePage !== undefined) {
        document.getElementsByClassName(pages[activePage].class)[0].classList.add("hidden")
    }

    document.getElementsByClassName(pages[page].class)[0].classList.remove("hidden")
    activePage = page

    if(pages[activePage].function != undefined){
        pages[activePage].function()
    }
}

document.addEventListener("DOMContentLoaded", () => {
    showPage("login")
})