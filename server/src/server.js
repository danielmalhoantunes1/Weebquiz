
const http = require("node:http")
let fs = require('node:fs')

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
                    response.end(JSON.stringify({
                        status: "OK",
                        questions: questions
                    }))
                    return
                }

                // Get questions by Id
                if (request.method === "GET" && request.url === "/api/get_questions") {
                    const question = await API.getQuestionById(request.headers.id)

                    if (question === null) {
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "Invalid Question ID",
                        }))
                        return
                    }
                
                    response.writeHead(200)
                    response.end(JSON.stringify({
                        status: "OK",
                        question: question
                    }))
                    return
                }

                // Get player by username
                if (request.method === "GET" && request.url === "/api/get_player") {
                    const token = request.headers.token
                    
                    username = verifyToken(token)

                    const result = await API.getPlayerByUsername(username)

                    if (result === null) {
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "Invalid Username",
                        }))
                        return
                    }
                
                    response.writeHead(200)
                    response.end(JSON.stringify({
                        status: "OK",
                        player: result
                    }))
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
                        username = verifyToken(json.token)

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


                // Update the Player's progress and score
                if (request.method === "POST" && request.url === "/api/player_progress") {
                    let data = ''
                    request.on('data', chunk => {
                        data += chunk.toString()
                    })
                    request.on('end', async () => {
                        const json = JSON.parse(data)
                        username = verifyToken(json.token)

                        const result = await API.setPlayerProgress(username, json.current_question, json.current_score)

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


                // Get image by question ID
                if (request.method === "GET" && request.url === "/api/image") {
                    let file = await fs.promises.readFile(request.headers.filetoopen)

                    if (file === null) {
                        response.writeHead(200)
                        response.end(JSON.stringify({
                            status: "Invalid Image ID",
                        }))
                        return
                    }
                
                    response.writeHead(200, {'Content-Type': 'image/webp'})
                    response.end(JSON.stringify({
                        status: "OK",
                        image: file.toString('base64')
                    }))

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
