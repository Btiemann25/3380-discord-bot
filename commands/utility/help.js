/* 
Command: /help
Desc: Reads in and outputs help file for commands to user who typed command.
*/

import { MessageFlags, SlashCommandBuilder } from 'discord.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Creates absolute path to help file
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fullPath = path.join(__dirname, '..', 'content', 'help.json');

// Reads in help text from JSON file
const contents = fs.readFileSync(fullPath, 'utf-8');
const cmdDescs = JSON.parse(contents);

let text = "";

// Builds string for displaying help commands
for (const key in cmdDescs) {
	text += cmdDescs[key].text;
	text += "\n"
}

// Creates help cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName("help")
		.setDescription("Lists all bot commands"),
	// Replies to only the user requesting the commands list
	async execute(interaction) {
		await interaction.reply({
			content: text,
			flags: MessageFlags.Ephemeral
		});
	}
}

export default cmd;