/* 
Command: /lorem
Desc: Ouputs lorem ipsum text 
*/
import { SlashCommandBuilder } from "discord.js";

// Creates lorem ipsum cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName("lorem")
		.setDescription("Replies with lorem ipsum text"),
	async execute(interaction) {
		await interaction.reply("Lorem");
	}
}

export default cmd;