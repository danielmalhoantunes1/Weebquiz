
const http = require("node:http");
const { connectToDatabase } = require("./database");

async function startServer() {
    try {
        const db = await connectToDatabase();

        const server = http.createServer(async (req, res) => {
            res.setHeader("Content-Type", "application/json");

            try {
                // Health check
                if (req.method === "GET" && req.url === "/api/health") {
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        status: "OK",
                        database: "weebquiz"
                    }));
                    return;
                }

                // Get all questions
                if (req.method === "GET" && req.url === "/api/questions") {
                    const questions = await db
                        .collection("Questions")
                        .find({})
                        .toArray();

                    res.writeHead(200);
                    res.end(JSON.stringify(questions));
                    return;
                }

                // Get all players
                if (req.method === "GET" && req.url === "/api/players") {
                    const players = await db
                        .collection("Players")
                        .find({})
                        .toArray();

                    res.writeHead(200);
                    res.end(JSON.stringify(players));
                    return;
                }

                // Get all highscores
                if (req.method === "GET" && req.url === "/api/highscores") {
                    const highscores = await db
                        .collection("Highscores")
                        .find({})
                        .toArray();

                    res.writeHead(200);
                    res.end(JSON.stringify(highscores));
                    return;
                }

                // Route not found
                res.writeHead(404);
                res.end(JSON.stringify({
                    error: "Route not found"
                }));

            } catch (error) {
                console.error(error);

                res.writeHead(500);
                res.end(JSON.stringify({
                    error: "Internal server error"
                }));
            }
        });

        server.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.error("Error starting server:", error);
    }
}

startServer();
