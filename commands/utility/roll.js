/* 
Command: /roll
Desc: Prompts user for a die size and generates a roll using it.
*/

import { SlashCommandBuilder } from 'discord.js';


// Creates roll cmd
const cmd = {
	data: new SlashCommandBuilder()
		.setName('roll')
		.setDescription('Lets you take a roll of the dice!')
		.addIntegerOption((option) =>
			option
				.setName('roll')
				.setDescription(`Let's roll--literally!`)
				.setRequired(true)
				.addChoices(
					{ name: 'd4', value: 4 },
					{ name: 'd6', value: 6 },
					{ name: 'd10', value: 10 },
					{ name: 'd20', value: 20 }
				)
		),
	async execute(interaction) {
		// Gets chosen die
		const die = interaction.options.getInteger('roll');

		// Generates roll
		const roll = Math.floor(
			Math.random() * die
		) + 1;

		// Sends roll to user
		await interaction.reply(`You rolled a ${roll}!`);
	}
}

export default cmd;