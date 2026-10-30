/* 
Desc: Provides a setup method and game state map for the tic tac toe game command.
*/

import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

// 2D array for tic tac toe board
// Each inner array is a row, and each object is a column
// Each cell holds its id and label to display
const board = [
	[
		{id: '0', lbl: 'A1'},
		{id: '1', lbl: 'B1'},
		{id: '2', lbl: 'C1'}
	],
	[
		{id: '3', lbl: 'A2'},
		{id: '4', lbl: 'B2'},
		{id: '5', lbl: 'C2'}
	],
	[
		{id: '6', lbl: 'A3'},
		{id: '7', lbl: 'B3'},
		{id: '8', lbl: 'C3'}
	]
];

// Set to track available cells
const availableCells = new Set(
	[0, 1, 2, 3, 4, 5, 6, 7, 8]
);

// Creates tic tac toe board GUI
// Used to update board as game progresses
const getGameBoard = (board) => {
	return board.map((row) => 
		new ActionRowBuilder()
			.addComponents(
				row.map((cell) => 
					new ButtonBuilder()
						.setCustomId(cell.id)
						.setLabel(cell.lbl)
						.setStyle(ButtonStyle.Secondary)
				)
			)
	);
}

// Map to store game state
const games = new Map();

export {
	board,
	getGameBoard,
	availableCells,
	games
}