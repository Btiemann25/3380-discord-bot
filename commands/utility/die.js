/* 
Command: /die
Desc: Shuts down the discord bot process.
*/

import { SlashCommandBuilder } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

// Creates die cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName('die')
		.setDescription('Shuts down the bot (You monster)!'),
	async execute(interaction) {
		
		try {
			// Shuts down the bot process
			await interaction.reply(`Killing the bot (softly with your song)`);
			console.log('Shutting down bot');

			process.exit(0);
		} catch (err) {
			console.error('An error occurred during shutdown');
			process.exit(1);
		}
	} 
}

export default cmd;