document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm")
    const loginError = document.getElementById("loginError")

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault()
        loginError.textContent = ""

        const username = document.getElementById("username").value.trim()
        const password = document.getElementById("password").value

        // Check if fields are filled
        if (username === "" || password === "") {
            return
        }

        const response = await login(username, password)

        if (response.status !== "OK"){
            loginError.textContent = response.status

            return
        }

        localStorage.setItem("token", response.token)
        showPage("home")

    })

})