# README for 3380 Project 5 -- Discord Bot

## Description
Enables launching and interacting with a Discord bot that supports five unique slash commands.

## Config / Install Instructions

* Discord application permissions needed: `applications.commands`.

* To configure the necessary environment variables, create a .env file with these variables filled in:

	* **API_TOKEN**= (The API token for your Discord application)
	* **CLIENT_ID**= (The application ID for your Discord application)
	* **GUILD_ID**= (The server ID for the Discord server you're running the bot on)

* To install the dependencies, run `npm install` or `npm i`.

## Run Instructions

* First, register the commands against the Discord API by running:
	* `node deploy-cmds`

* Then, start up the bot with:
	* `node index`

## Bot Commands
Slash commands the bot accepts:
* `/help`: Replies with descriptions of all available commands.
* `/lorem`: Replies with a sentence of lorem ipsum text.
* `/roll`: Prompts the user for a choice of die, then generates and replies with the result of a random roll of that die.
* `/die`: Shuts down the program running the bot.
* `/game`: Starts up a game of tic tac toe with the player.

## AI Disclaimer

I used Gemini to get feedback on my tic tac toe design elements, and I asked it clarifying questions about the different data structures I used in the game's implementation.