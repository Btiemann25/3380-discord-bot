/* 
Command: /die
Desc: Shuts down discord bot IF server owner runs command
*/

import { SlashCommandBuilder } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const OWNER_ID = process.env.USER_ID;

// Creates die cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName('die')
		.setDescription('Shuts down the bot (You monster!'),
	async execute(interaction) {
		
		// Checks for valid user_id
		if (interaction.user.id !== OWNER_ID) {
			// Invalid ID -- sends error msg
			await interaction.reply(`You don't have permission to use this command.`);
		}
		else {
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
}

export default cmd;