import { Client, Collection, Events, GatewayIntentBits, MessageFlags } from 'discord.js';
import dotenv from 'dotenv';
// Sets up env vars
dotenv.config();

// Imports cmds
import lorem from './commands/utility/lorem.js';
import roll from './commands/utility/roll.js';
import die from './commands/utility/die.js';
import tictac from './commands/utility/tictactoe.js';
import help from './commands/utility/help.js';

// Gets API token
const TOKEN = process.env.API_TOKEN;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// Adds cmds to client
client.commands = new Collection();
client.commands.set(lorem.data.name, lorem);
client.commands.set(roll.data.name, roll);
client.commands.set(die.data.name, die);
client.commands.set(tictac.data.name, tictac);
client.commands.set(help.data.name, help);

client.on(Events.ClientReady, readyClient => {
	console.log(`Logged in as ${readyClient.user.tag}!`);
});

// Listens for cmd
client.on(Events.InteractionCreate, async interaction => {

	// TTT board button pressed -- handles button press
	if (interaction.isButton()) {
		await tictac.btnPressed(interaction);
		return;
	}

	if (!interaction.isChatInputCommand()) return;

	const command = 
	interaction.client.commands.get(
		interaction.commandName
	);

	if (!command) { 
		// Cmd not found -- logs error
		console.error(`Could not find command ${interaction.commandName}.`); 
		return; 
	}

	try {
		// Executes current cmd
		await command.execute(interaction);
	} catch (err) {
		// Handles any errors
		console.error(err);
		if ( interaction.replied || interaction.deferred ) {
			await interaction.followUp({ content: 'An error occurred while trying to run this command!', flags: MessageFlags.Ephemeral })
		}
		else {
			await interaction.reply({ content: 'An error occurred while trying to run this command!', flags: MessageFlags.Ephemeral })
		}
	}
});

client.login(TOKEN);