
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
                    const questions = await API.getAllQuestions

                    response.writeHead(200)
                    response.end(JSON.stringify(questions))
                    return
                }

                // Get questions by Id
                if (request.method === "GET" && request.url === "/api/questions/${id}") {
                    const question = await API.getQuestionById(id)

                    response.writeHead(200)
                    response.end(JSON.stringify(question))
                    return
                }

                // Create a new player
                if (request.method === "POST" && request.url === "/api/create_player") {
                    let data = ''
                    request.on('data', chunk => {
                        data += chunk.toString()
                    })
                    request.on('end', async () => {
                        const json = JSON.parse(data)
                        const result = await API.createPlayer(json.username, json.password)

                        if (result === null) {
                            response.writeHead(200)
                            response.end(JSON.stringify({
                                status: "Invalid Credentials",
                            }))
                            
                            return
                        }
                    
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "OK"
                        }))
                    })
                    return
                }

                // Update the Player's game questions
                if (request.method === "POST" && request.url === "/api/player_questions") {
                    let data = ''
                    request.on('data', chunk => {
                        data += chunk.toString()
                    })
                    request.on('end', async () => {
                        const json = JSON.parse(data)

                        console.log(json)

                        username = verifyToken(json.token)
                        console.log(username)


                        const result = await API.setPlayerQuestions(username, json.gameQuestions)

                        if (result === null) {
                            response.writeHead(200)
                            response.end(JSON.stringify({
                                status: "Something went wrong",
                            }))
                            
                            return
                        }
                    
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "OK",
                            firstQuestion: result
                        }))
                    })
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

                // Get all highscores
                if (request.method === "GET" && request.url === "/api/highscores") {
                    const highscores = await API.getAllHighscores()

                    response.writeHead(200)
                    response.end(JSON.stringify(highscores))
                    return
                }

                //Get highscore by Player
                if (request.method === "GET" && request.url === "/api/highscores/${userId}") {
                    const highscores = await API.getHighscoreByPlayer(userId)

                    response.writeHead(200)
                    response.end(JSON.stringify(highscores))
                    return
                }

                //Create a new highscore
                if (request.method === "POST" && request.url === "/api/create_highscore") {
                    let data = ''
                    request.on('data', chunk => {
                        data += chunk.toString()
                    })
                    request.on('end', async () => {
                        const json = JSON.parse(data)
                        const result = await API.saveHighscore(json.userId, json.score)

                        if (result === null) {
                            response.writeHead(200)
                            response.end(JSON.stringify({
                                status: "Invalid Credentials",
                            }))
                            
                            return
                        }
                    
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "OK"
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
