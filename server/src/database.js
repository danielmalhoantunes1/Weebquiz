
const mongodb = require("mongodb");

const client = new mongodb.MongoClient(
    "mongodb://localhost:27017"
);

async function connectToDatabase() {
    await client.connect();

    console.log("Connected to MongoDB!");

    return client.db("weebquiz");
}

module.exports = {
    connectToDatabase,
    client
};
