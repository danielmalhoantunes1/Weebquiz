
const API_URL = "http://localhost:3000/api";

// GENERAL REQUEST FUNCTION

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "API request failed");
    }

    return data;
}


// QUESTIONS

async function getAllQuestions() {
    return await apiRequest("/questions");
}

async function getQuestionById(id) {
    return await apiRequest(`/questions/${id}`);
}

async function getQuestionsByDifficulty(difficulty) {
    return await apiRequest(`/questions?difficulty=${difficulty}`);
}

async function createQuestion(question) {
    return await apiRequest("/questions", {
        method: "POST",
        body: JSON.stringify(question)
    });
}

async function updateQuestion(id, data) {
    return await apiRequest(`/questions/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
}

async function deleteQuestion(id) {
    return await apiRequest(`/questions/${id}`, {
        method: "DELETE"
    });
}


// PLAYERS

async function getAllPlayers() {
    return await apiRequest("/players");
}

async function getPlayerById(id) {
    return await apiRequest(`/players/${id}`);
}

async function getPlayerByUsername(username) {
    return await apiRequest(`/players?username=${username}`);
}

async function createPlayer(username, password) {
    return await apiRequest("/players", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });
}

async function login(username, password) {
    return await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });
}

async function deletePlayer(id) {
    return await apiRequest(`/players/${id}`, {
        method: "DELETE"
    });
}


// HIGHSCORES

async function getAllHighscores() {
    return await apiRequest("/highscores");
}

async function getHighscoreById(id) {
    return await apiRequest(`/highscores/${id}`);
}

async function getHighscoreByPlayer(userId) {
    return await apiRequest(`/highscores/player/${userId}`);
}

async function saveHighscore(userId, score) {
    return await apiRequest("/highscores", {
        method: "POST",
        body: JSON.stringify({ userId, score })
    });
}

async function deleteHighscore(userId) {
    return await apiRequest(`/highscores/player/${userId}`, {
        method: "DELETE"
    });
}
