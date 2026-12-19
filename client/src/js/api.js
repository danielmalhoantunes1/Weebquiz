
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


async function getAllQuestions() {
    return await apiRequest("/questions");
}

async function getQuestionById(id) {
    return await apiRequest(`/questions/${id}`);
}


async function createPlayer(username, password) {
    return await apiRequest("/create_player", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });
}

async function setPlayerQuestions(token, gameQuestions) {
    return await apiRequest("/player_questions", {
        method: "POST",
        body: JSON.stringify({ token, gameQuestions })
    });
}

async function login(username, password) {
    return await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });
}


// HIGHSCORES

async function getAllHighscores() {
    return await apiRequest("/highscores");
}

async function getHighscoreByPlayer(userId) {
    return await apiRequest(`/highscores/player/${userId}`);
}

async function saveHighscore(userId, score) {
    return await apiRequest("/create_highscore", {
        method: "POST",
        body: JSON.stringify({ userId, score })
    });
}