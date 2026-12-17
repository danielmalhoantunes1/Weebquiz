
function createAPI(db) {
    const questions = db.collection("Questions");
    const players = db.collection("Players");
    const highscores = db.collection("Highscores");

    // QUESTIONS

    async function getAllQuestions() {
        return await questions.find({}).toArray();
    }

    async function getQuestionById(id) {
        return await questions.findOne({ id: Number(id) });
    }

    async function getQuestionsByDifficulty(difficulty) {
        return await questions.find({
            difficulty: Number(difficulty)
        }).toArray();
    }

    // PLAYERS

    async function getAllPlayers() {
        return await players.find({}).toArray();
    }

    async function getPlayerById(id) {
        return await players.findOne({
            id: Number(id)
        });
    }

    async function getPlayerByUsername(username) {
        return await players.findOne({
            username: username
        });
    }

    async function createPlayer(username, password) {
        const existing = await players.findOne({
            username: username
        });

        if (existing) {
            throw new Error("Username already exists");
        }

        const lastPlayer = await players.find({})
            .sort({ id: -1 })
            .limit(1)
            .toArray();

        const newPlayer = {
            id: lastPlayer.length > 0
                ? lastPlayer[0].id + 1
                : 1,
            username: username,
            password: password,
            game_questions: [],
            current_question: 0,
            current_score: 0
        };

        const result = await players.insertOne(newPlayer);

        return await players.findOne({
            id: newPlayer.id
        });
    }

    async function login(username, password) {
        return await players.findOne({
            username,
            password
        });
    }

    async function deletePlayer(id) {
        const result = await players.deleteOne({
            id: Number(id)
        });

        return result.deletedCount > 0;
    }

    // HIGHSCORES

    async function getAllHighscores() {
        return await highscores.find({})
            .sort({ highscore: -1 })
            .toArray();
    }

    async function getHighscoreById(id) {
        return await highscores.findOne({
            id: Number(id)
        });
    }

    async function getHighscoreByPlayer(userId) {
        return await highscores.findOne({
            user_id: Number(userId)
        })
    }

    async function saveHighscore(userId, score) {
        const player = await players.findOne({
            id: Number(userId)
        });

        if (!player) {
            throw new Error("Player not found");
        }

        const newScore = Number(score);

        if (!Number.isFinite(newScore) || newScore < 0) {
            throw new Error("Invalid highscore");
        }

        const existing = await highscores.findOne({
            user_id: player.id
        });

        if (existing) {
            await highscores.updateOne(
                { user_id: player.id },
                {
                    $set: {
                        username: player.username,
                        highscore: Math.max(existing.highscore, newScore)
                    }
                }
            );
        } else {
            const lastHighscore = await highscores.find({})
                .sort({ id: -1 })
                .limit(1)
                .toArray();

            await highscores.insertOne({
                id: lastHighscore.length > 0
                    ? lastHighscore[0].id + 1
                    : 1,
                user_id: player.id,
                username: player.username,
                highscore: newScore
            });
        }

        return await getHighscoreByPlayer(player.id);
    }

    async function deleteHighscore(userId) {
        const result = await highscores.deleteOne({
            user_id: Number(userId)
        });

        return result.deletedCount > 0;
    }

    return {
        // Questions
        getAllQuestions,
        getQuestionById,
        getQuestionsByDifficulty,

        // Players
        getAllPlayers,
        getPlayerById,
        getPlayerByUsername,
        createPlayer,
        login,
        deletePlayer,

        // Highscores
        getAllHighscores,
        getHighscoreById,
        getHighscoreByPlayer,
        saveHighscore,
        deleteHighscore
    };
}

module.exports = {
    createAPI
}
