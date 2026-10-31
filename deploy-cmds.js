/* 
Desc: Registers bot slash cmds against the Discord API.
*/

import { REST, Routes } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

// Imports cmds
import lorem from './commands/utility/lorem.js';
import roll from './commands/utility/roll.js';
import die from './commands/utility/die.js';
import tictac from './commands/utility/tictactoe.js';
import help from './commands/utility/help.js';

// Sets env vars
const TOKEN = process.env.API_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

const commands = [];

// Adds cmds
commands.push(lorem.data.toJSON());
commands.push(roll.data.toJSON());
commands.push(die.data.toJSON());
commands.push(tictac.data.toJSON());
commands.push(help.data.toJSON());

const rest = new REST({ version: '10' }).setToken(TOKEN);

try {
	console.log('Started refreshing application (/) commands.');

	await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), { body: commands });

	console.log('Successfully reloaded application (/) commands.');
} catch (err) {
	console.error(err);
}