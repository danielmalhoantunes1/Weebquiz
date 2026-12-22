<h1 align="center">ANIMEQUIZ</h1>
<p align="center"><b>A single-page anime-themed Quiz game, only using Electron, NodeJS and MongoDB</b><br><br>
</p>

***
# The Concept
This game consists on a quiz of 15 anime-related questions, where each 3 questions answered, their difficulty will increase, up to 5 difficulties in total. The questions are chosen randomly from a collection of 45 questions (9 per difficulty). At the end of the game, players will receive a rank based on the number of questions answered correctly. This game also offers authentication features, that allow users to continue a previously started game and submit their highscores to a leaderborad.

# GitHub Repository Link
<b>https://github.com/danielmalhoantunes1/Weebquiz </b>

# Link to the live Node server hosted on DEI's server
<b>web-dev-grupo02.dei.uc.pt:3000</b>


# Project Decription
## Login/Register Page
![login page](./server/media/README-images/login_page.png)

Upon loading the page, users will be greeted with our login/register page where they can create an account and then use their chosen credentials to login.

Users are stored in a collection in the database, that contains the following information:  

1. Their Id (which is an incremental number for each user created);
2. Their username;
3. Their password;
4. An array of the 15 Ids belonging to the 15 questions tht they will answer in the quiz (this array will be empty upon creating the user);
5. The number of questions that user has already answered in the quiz (which will be 0 upon creating the user);
6. The score/number of correct answers answered by that user in the quiz (which will be 0 upon creating the user).

## Home Page
![home page](./server/media/README-images/home_page.png)

After logging in, the users are shown the "Home" page of the game, showing its rules and a few options: the users can either start a new quiz, with the <b>New Game </b> button, which will randomly choose and assign to that user 15 questions and start the game, or continue a previously started game, with the <b>Continue Game </b> button, which will use the aforementioned user attributes to put the game exactly where the user left it off. This option will not work if the user has not yet started any game.

Alternatively, the users can use the respective buttons to either go to the Leaderboards page or even, logging out of their account.

## The Quiz
![results page](./server/media/README-images/game.png)

When playing the game, as mentioned before, the players will be shown a set of 15 randomly selected questions, which increase in difficulty every 3 questions answered. Every question has an image associated and 3 possible answers. The players must then choose the answer they think it is right for each question, advancing to the next question until all 15 are answered, in which the player is redirected to the Results Page, described further below.

If at any moment, the player wants to quit the game, they can do so by clicking the respective button, which will take them back to the Home Page.

As mentioned before, the game's questions are stored in a collection in the database, that contains the following information:  

1. Their Id;
2. The string for the question itself;
3. An array of strings containing each of the available answer options;
4. A string containing what is the correct answer;
5. A number of 1 to 5, describing the question's difficulty;
6. A link for the question's respective descriptive image.

## Results Page
![results page](./server/media/README-images/results.png)

After answering the 15 questions, the players are redirected to the Results Page. In there, they will be able to see the number of questions that they answered correctly, and will be given a letter rank. The ranking system is as follows:

- 0 correct answers -> <b> F Rank </b>
- 1 to 3 correct answers -> <b> E Rank </b>
- 4 to 6 correct answers -> <b> D Rank </b>
- 7 or 8 correct answers -> <b> C Rank </b>
- 9 or 10 correct answers -> <b> B Rank </b>
- 11 or 12  correct answers -> <b> A Rank </b>
- 13 or 14 correct answers -> <b> S Rank </b>
- 15 correct answers -> <b> P Rank </b>

If it is the first time the player completes the game, or if the score that the player obtained is higher than their previous highscore, the game will save the player's current score on database as their highscore.


## Leaderboard
![leaderboard](./server/media/README-images/leaderboard.png)

In the Leaderboard, users are able to see the Top 10 players with the best highscores in the game.

As mentioned before, highscores are stored in a collection in the database, that contains the following information:  

1. Their Id (which is an incremental number for each highscore created);
2. The Id of the user whose highscore belongs to;
3. The username of the user whose highscore belongs to;
4. A number from 0 to 15 corresponding to the highscore itself.

# Running Instructions
## On a regular device
To run the game on a regular device, the user must first have a container running MongoDB. To do so, one can use the following command on a terminal, with Docker Desktop running:

    docker run --rm -p 27017:27017 -v mongo:/data/db --name mongo mongo

The user must then start both the server and client's side. They can do this by opening terminals on both <i>server</i> and <i>client</i> folders and running (on the server's side first and then, the client's) the command:

    pnpm debug

## On DEI's VM
To run the client side and connect it to server running on the VM, the user must open a terminal on the <i>client</i> folder and run the following command: 
    
    "pnpm start"

If that does not work, which will probably be the case when running the client side on a device running Windows, the user can alternativelly input:

    .\start.bat

# API
The endpoints we created on the APIs used on our project are as follows:

1. <b>getQuestionById(id):</b> returns a question from the Questions collection in the database, based on the given Id (a number between 1 and 45);
2. <b>getPlayerByUsername(username):</b> returns a user from the Players collection in the database, based on the given username;
3. <b>createPlayer(username, password):</b> used on the Register Page to add a new player to the database;
4. <b>setPlayerQuestions(username, gameQuestions):</b> used everytime a player starts a new game to give them their array of 15 randomly selected questions, which will be used to play the game;
5. <b>setPlayerProgress(username, current_question, current_score):</b> used when a player starts a new game and everytime they answer one of the questions of the quiz, in order to set their current score and current question index on their respective field in the database;
6. <b>login(username, password):</b> simply returns a player based on the given username and password. Used during the login;
7. <b>get10Highscores():</b> returns the top 10 highest highscores from the Highscores collection in the database;
8. <b>getHighscoreByPlayer(userId):</b> gets a specific player's highscore, based on their Id;
9. <b>saveHighscore(userId, score)</b> uses the previous endpoint to check for a player's highscore and, if it is smaller than the newly obtained score, the latter becomes the player's new highscore;
10. <b>getImage(filetoopen):</b> used to obtain a question's respective image from the server.


# Work Distribution

## Daniel Antunes
- Initial setup of the project (both versions of <i>"pnpm-lock.yaml"</i> and <i>"package.json"</i>, the <i>"database.js"</i> file that deals with the connection of the MongoDB database);
- Initial version of <i>"styles.css"</i>, <i>"server.js"</i> and both verions of <i>"api.js"</i>;
- Creation of a script, <i>"init-db"</i>, used to populate the database with the questions for the quiz and dummy data for the players and highscore;
- Endpoints and functions for the functioning of the Login Page (<i>"login.js"</i>), Register Page (<i>"register.js"</i>) and Highscores Page (<i>"highscores.js"</i>).
- README review and corrections.

## Rodrigo Coelho
- Database files creation (<i>"Questions.json"</i>, <i>"Players.json"</i>, <i>"Highscores.json"</i>)
- Image selection for the questions (in the media folder on the server side);
- Cryptographic operations file <i>"crypto.js"</i>, used for the player's session token.
- Revamp of the game's visual identity, by reworking a lot of <i>"index.html"</i> and <i>"styles.css"</i>;
- Almost complete rework of both <i>"server.js"</i> and both verions of <i>"api.js"</i>, to make them do the required features of the project;
- Endpoints and functions for the functioning of the Home Page (<i>"home.js"</i>), Game Page (<i>"game.js"</i>) and Results Page (<i>"results.js"</i>), as well as the file <i>"index.js"</i>, used to allow the changing of what is shown in the page and maintain it's single-page nature;
- Setup of the code function on DEI's VM, and by extension, creation of both <i>"renderer.js"</i> and <i>"start.bat"</i>;
- This README md file.