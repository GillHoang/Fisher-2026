import { Client } from 'discord.js-selfbot-v13';
import { registerErrorEvents } from './Error';
import { registerReadyEvents } from './Ready';
import { registerMessageEvents } from './MessageCreate';

export function registerAllEvents(client: Client): void {
	registerErrorEvents(client);
	registerReadyEvents(client);
	registerMessageEvents(client);
}
