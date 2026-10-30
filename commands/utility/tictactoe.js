/* 
Command: /game
Desc: Lets user play a game of tic tac toe.
*/

import { SlashCommandBuilder } from 'discord.js';
import { board, getGameBoard, availableCells, games } from './tictac_setup.js';

const boardSymbols = Object.freeze({
	X: 'X',
	O: 'O'
});

// Creates tictactoe cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName('game')
		.setDescription('Lets you play tic tac toe with the bot!'),
	// Initializes the game
	async execute(interaction) {
		
		// Gets the tic tac toe board
		const btnBoard = getGameBoard(board);

		// Sends board to start game
		const message = await interaction.reply({
			content: 'Your move.',
			components: btnBoard,
			withResponse: true
		});

		const playerId = interaction.user.id;
		const messageId = message.resource?.message?.id || response.id;

		// Updates game state map
		games.set(messageId, {
			board,
			availableCells,
			message,
			playerId
		});
	},
	// Handles button presses on the game board
	async btnPressed(interaction) {

		const messageId = interaction.message.id;

		// Gets current game state
		const game = games.get(messageId);

		if (!game) {
			// Game not found -- replies w/ error msg
			return interaction.reply(`An error has occurred: Game not found.`);
		}

		const { board, availableCells, playerId } = game;

		const userId = interaction.user.id;

		// Checks for valid userId
		if (userId !== playerId) {
			// Invalid user -- replies w/ error msg
			return interaction.reply({
				content: 'This is not your game. If you want to play tic tac toe, though, start a game with /game',
				ephemeral: true
			});
		}

		// Gets chosen cell
		const userChoice = parseInt(interaction.customId);

		// Removes choice from available cells
		availableCells.delete(userChoice);

		// Creates new board with marked choice
		const newBoard = board.map((row) =>
			row.map(item => {
				if (item.id === String(userChoice)) {
					return {...item, lbl: boardSymbols.X }
				}
				return item;
			})
		);

		// Sends updated board to discord
		const message = await interaction.update({
			content: `You took ${userChoice}!`,
			components: getGameBoard(newBoard)
		});

		// Saves game state
		games.set(messageId, {
			board: newBoard,
			availableCells,
			message,
			playerId
		});
	}
}

export default cmd;