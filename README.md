<h1 align="center">ANIMEQUIZ</h1>
<p align="center"><b>A single-page anime-themed Quiz game, only using Electron, NodeJS and MongoDB</b><br><br>
</p>

***
## The Concept
This game consists on a quiz of 15 anime-related questions, where each 3 questions answered, their difficulty will increase, up to 5 difficulties in total. The questions are chosen randomly from a collection of 45 questions (9 per difficulty). At the end of the game, players willm recive a rank based on the number of questions answered correctly. This game also offers authentication deatures, that allow users to continue a previously started game and submit their highscores to a leaderborad.


## Project Decription
![login page](./server/media/README-images/login_page.png)

Upon loading the page, users will be greeted with our login/register page where they can create an account and then use their chosen credentials to login.<br> 
Users are stored in a collection in the database, that contains the following information:  

1. Their Id (which is an incremental number for each user created)
2. Their username
3. Their password
4. An array of the 15 Ids belonging to the 15 questions tht they will answer in the quiz (this array will be empty upon creating the user) 
5. The number of questions that user has already answered in the quiz (which will be 0 upon creating the user)
6. The score/number of correct answers answered by that user in the quiz (which will be 0 upon creating the user)


![home page](./server/media/README-images/home_page.png)

After logging in, the users are shown the "Home" page of the game, showing its rules and a few options: the users can either start a new quiz, with the <b>New Game </b> button, which will randomly choose and assign to that user 15 questions and start the game, or continue a previously started game, with the <b>Continue Game </b> button, which will use the aforementioned user attributs to put the game exactly where the user left it off. This option will not work if the user has not yet started any game.

Alternatively, the users can use the respective buttons to either go to the Leaderboards page or even, logging out of their account.

