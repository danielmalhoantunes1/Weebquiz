const { MongoClient } = require("mongodb")
const fs = require("fs")
const path = require("path")

const uri = "mongodb://localhost:27017"
const client = new MongoClient(uri)

async function initializeDatabase() {
    try {
        await client.connect()

        const db = client.db("Quiz")

        await db.dropDatabase()

        await db.createCollection("Players")
        await db.createCollection("Questions")
        await db.createCollection("Highscores")

        const questionsPath = path.join(__dirname, "../Questions.json")
        const questions = JSON.parse(
            fs.readFileSync(questionsPath, "utf8")
        )

        const playersPath = path.join(__dirname, "../Players.json")
        const players = JSON.parse(
            fs.readFileSync(playersPath, "utf8")
        )

        const highscoresPath = path.join(__dirname, "../Highscores.json")
        const highscores = JSON.parse(
            fs.readFileSync(highscoresPath, "utf8")
        )

        await db.collection("Questions").insertMany(questions)
        await db.collection("Players").insertMany(players)
        await db.collection("Highscores").insertMany(highscores)

        console.log("Database initialized successfully!")
    }
    catch (error) {
        console.error("Database initialization failed:", error)
    }
    finally {
        await client.close()
    }
}

initializeDatabase()