
const http = require("node:http")
const { connectToDatabase } = require("./database")
const { createAPI } = require("./api")
const { createToken, verifyToken } = require("./crypto")

async function startServer() {
    try {
        const db = await connectToDatabase()

        const API = createAPI(db)

        const server = http.createServer(async (request, response) => {
            response.setHeader("Content-Type", "application/json")

            try {
                // Health check
                if (request.method === "GET" && request.url === "/api/health") {
                    response.writeHead(200)
                    response.end(JSON.stringify({
                        status: "OK",
                        database: "weebquiz"
                    }))
                    return
                }

                // Get all questions
                if (request.method === "GET" && request.url === "/api/questions") {
                    const questions = await db
                        .collection("Questions")
                        .find({})
                        .toArray()

                    response.writeHead(200)
                    response.end(JSON.stringify(questions))
                    return
                }

                // Get all players
                if (request.method === "GET" && request.url === "/api/players") {
                    const players = await db
                        .collection("Players")
                        .find({})
                        .toArray()

                    response.writeHead(200)
                    response.end(JSON.stringify(players))
                    return
                }

                // Get all highscores
                if (request.method === "GET" && request.url === "/api/highscores") {
                    const highscores = await db
                        .collection("Highscores")
                        .find({})
                        .toArray()

                    response.writeHead(200)
                    response.end(JSON.stringify(highscores))
                    return
                }

                //Login Request
                if (request.method === "POST" && request.url === "/api/login") {
                    let data = ''
                    request.on('data', chunk => {
                        data += chunk.toString()
                    })
                    request.on('end', async () => {
                        const json = JSON.parse(data)
                        const result = await API.login(json.username, json.password)

                        if (result === null) {
                            response.writeHead(200)
                            response.end(JSON.stringify({
                                status: "Invalid Credentials",
                            }))
                            
                            return
                        }

                        const token = createToken({username: result.username})
                    
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "OK",
                            token
                        }))
                    })
                    return
                }

                // Route not found
                response.writeHead(404)
                response.end(JSON.stringify({
                    error: "Route not found"
                }))

            } catch (error) {
                console.error(error)

                response.writeHead(500)
                response.end(JSON.stringify({
                    error: "Internal server error"
                }))
            }
        })

        server.listen(3000, () => {
            console.log("Server running on port 3000")
        })

    } catch (error) {
        console.error("Error starting server:", error)
    }
}

startServer()
