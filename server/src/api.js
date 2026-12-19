
function createAPI(db) {
    const questions = db.collection("Questions");
    const players = db.collection("Players");
    const highscores = db.collection("Highscores");

    async function getAllQuestions() {
        return await questions.find({}).toArray();
    }


    async function getQuestionById(id) {
        return await questions.findOne({ id: Number(id) });
    }


    async function getPlayerByUsername(username) {
        return await players.findOne({
            username: username.username
        });
    }


    async function createPlayer(username, password) {
        const existing = await players.findOne({
            username: username
        });

        if (existing) {
            return null;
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


    async function setPlayerQuestions(username, gameQuestions) {

        const existing = await players.findOne({username: username.username});

        if (!existing) {
            return null;
        }

        const update = await players.updateOne({ username: username.username }, { $set: { game_questions: gameQuestions} });

        return "OK";
    }


    async function setPlayerProgress(username, current_question, current_score) {

        const existing = await players.findOne({username: username.username})
   
        if (!existing) {
            return null;
        }

        const update = await players.updateOne({ username: username.username }, { $set: { current_question: current_question.current_question, current_score: current_score.current_score} });

        return "OK";
    }


    async function login(username, password) {
        return await players.findOne({
            username,
            password
        });
    }


    async function getAllHighscores() {
        return await highscores.find({})
            .sort({ highscore: -1 })
            .toArray();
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

        if (newScore > 15 || newScore < 0) {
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


    return {
        // Questions
        getAllQuestions,
        getQuestionById,

        // Players
        getPlayerByUsername,
        createPlayer,
        setPlayerQuestions,
        setPlayerProgress,
        login,

        // Highscores
        getAllHighscores,
        getHighscoreByPlayer,
        saveHighscore
    };
}

module.exports = {
    createAPI
}
