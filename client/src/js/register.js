document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("goToRegister").addEventListener("click", () => {
        showPage("register");
    });

    document.getElementById("backToLogin").addEventListener("click", () => {
        showPage("login");
    });

    const registerForm = document.getElementById("registerForm");
    const registerError = document.getElementById("registerError");

    registerForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        registerError.textContent = "";

        const username = document.getElementById("registerUsername").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Check if fields are filled
        if (username === "" || password === "" || confirmPassword === "") {
            registerError.textContent = "Please fill in all fields.";
            return;
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            registerError.textContent = "Passwords do not match.";
            return;
        }

        try {

            const response = await createPlayer(username, password);

            if (response.status !== "OK") {
                registerError.textContent = response.status;
                return;
            }

            registerForm.reset();

            showPage("login");

        } catch (error) {
            registerError.textContent = error.message;
        }

    });

});
