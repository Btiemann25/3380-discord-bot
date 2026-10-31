/* 
Desc: Provides the game elements, board setup and disable methods, and game state map for the tic tac toe game command.
*/

import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

// 2D array for tic tac toe board
// Each inner array is a row, and each object is a cell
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

/* Stores winning combinations
   Every first element is the row
   Every second element is the column */
const winLines = [
	// Rows
	[[0, 0], [0, 1], [0, 2]],
	[[1, 0], [1, 1], [1, 2]],
	[[2, 0], [2, 1], [2, 2]],
	// Columns
	[[0, 0], [1, 0], [2, 0]],
	[[0, 1], [1, 1], [2, 1]],
	[[0, 2], [1, 2], [2, 2]],
	// Diagonals
	[[0, 0], [1, 1], [2, 2]],
	[[0, 2], [1, 1], [2, 0]]
];

// Set to track available cells
const availableCells = new Set(
	[0, 1, 2, 3, 4, 5, 6, 7, 8]
);

// Tic Tac Toe symbols enum
const BoardSymbols = Object.freeze({
	X: 'X',
	O: 'O'
});

// Creates tic tac toe board GUI
// Used to update board as game progresses
const getGameBoard = (board) => {
	return board.map((row) => 
		new ActionRowBuilder()
			.addComponents(
				row.map((cell) => {
					const btn = new ButtonBuilder()
						.setCustomId(cell.id)
						.setLabel(cell.lbl)
						.setStyle(ButtonStyle.Secondary)
					if ( cell.lbl === BoardSymbols.X || cell.lbl === BoardSymbols.O ) {
						// Marked cell -- disables btn
						btn.setDisabled(true);
					}
					return btn;
				})
			)
	);
}

// Disables game board
const disableBoard = (board) => {
	return board.map((row) => 
		new ActionRowBuilder()
			.addComponents(
				row.map((cell) => 
					new ButtonBuilder()
						.setCustomId(cell.id)
						.setLabel(cell.lbl)
						.setStyle(ButtonStyle.Secondary)
						.setDisabled(true)
				)
			)
	);
}

// Map to store game state
const games = new Map();

export {
	board,
	winLines,
	BoardSymbols,
	getGameBoard,
	disableBoard,
	availableCells,
	games
}