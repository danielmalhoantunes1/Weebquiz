pages = {
    login: {
        class: "login-page"
    },
    home: {
        class: "home-page"
    }
}

let activePage = undefined

function showPage(page) {
    if (activePage !== undefined) {
        document.getElementsByClassName(pages[activePage].class)[0].classList.add("hidden")
    }

    document.getElementsByClassName(pages[page].class)[0].classList.remove("hidden")
    activePage = page
}

document.addEventListener("DOMContentLoaded", () => {
    showPage("login")
})