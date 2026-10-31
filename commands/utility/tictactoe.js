/* 
Command: /game
Desc: Lets user play a game of tic tac toe.
*/

import { SlashCommandBuilder } from 'discord.js';
import { board, winLines, BoardSymbols, 
		getGameBoard, availableCells, games, 
		disableBoard } from './tictac_setup.js';

// Helper function -- updates game board array to mark choice
const updateBoard = (board, choice, boardSymbol) => {
	return board.map((row) =>
			row.map(cell => {
				if (cell.id === String(choice)) {
					// Marks user move
					return {...cell, lbl: boardSymbol }
				}
				return cell;
			})
		);
}

// Helper function -- checks for winner
const checkWinner = (board) => {
	
	// Iterates over all possible win combinations
	for (const line of winLines) {
		const [a, b, c] = line;

		// Gets the cells for current combination
		const cellA = board[a[0]][a[1]];
		const cellB = board[b[0]][b[1]];
		const cellC = board[c[0]][c[1]];

		// Checks if the current cell labels match
		if (cellA && cellA.lbl === cellB.lbl && cellB.lbl === cellC.lbl) {
			// Winner -- returns true
			return true;
		}
	}
	return false;
}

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

		// Creates copy of available cells for new game
		const currCells = new Set(availableCells);

		// Inits game state map
		games.set(messageId, {
			board,
			currCells,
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

		// Destructures game elements
		const { board, currCells, playerId } = game;
		const userId = interaction.user.id;

		// Checks for valid userId
		if (userId !== playerId) {
			// Invalid user -- replies w/ error msg
			return interaction.reply({
				content: 'This is not your game. If you want to play tic tac toe, though, start a game with /game',
				ephemeral: true
			});
		}

		// Gets user's move
		const userChoice = parseInt(interaction.customId);

		// Removes choice from available cells
		currCells.delete(userChoice);

		// Creates updated game board
		let newBoard = updateBoard(board, userChoice, BoardSymbols.X);

		// Checks if user won before allowing bot move
		if (checkWinner(newBoard)) {
			// User wins -- sends msg and disables game
			await interaction.update({
				content: `You (${BoardSymbols.X}) win!`,
				components: disableBoard(newBoard)
			});
			return;	
		}
		
		// Gets bot's move
		const choiceIdx = Math.floor(Math.random() * currCells.size);
		const botChoice = [...currCells][choiceIdx];

		// Removes choice from available cells
		currCells.delete(botChoice);

		// Creates new board with bot's choice
		newBoard = updateBoard(newBoard, botChoice, BoardSymbols.O);

		// Checks again for bot win
		if (checkWinner(newBoard)) {
			// Bot wins -- sends msg and disables game
			await interaction.update({
				content: `Bot (${BoardSymbols.O}) wins!`,
				components: disableBoard(newBoard)
			});
			return;	
		}

		// Gets display label of user choice
		const labelMap = { 0: 'A', 1: 'B', 2: 'C' }
		const labelRow = Math.floor(userChoice / 3) + 1;
		const labelCol = userChoice % 3;

		// Sends updated board to discord
		const message = await interaction.update({
			content: `You took ${labelMap[labelCol]}${labelRow}!`,
			components: getGameBoard(newBoard)
		});

		// Saves updated game state
		games.set(messageId, {
			board: newBoard,
			currCells,
			message,
			playerId
		});
	}
}

export default cmd;