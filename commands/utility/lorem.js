/* 
Command: /lorem
Desc: Reads in lorem ipsum JSON and ouputs contained lorem ipsum text 
*/
import { SlashCommandBuilder } from 'discord.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Creates absolute path to lorem file
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fullPath = path.join(__dirname, '..', 'content', 'lorem_ipsum.json');

// Reads in lorem ipsum text from JSON file
const contents = await fs.readFile(fullPath, 'utf-8');
const text = JSON
	.parse(contents)
	.text;

// Creates lorem ipsum cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName("lorem")
		.setDescription("Replies with lorem ipsum text"),
	async execute(interaction) {
		await interaction.reply(text);
	}
}

export default cmd;