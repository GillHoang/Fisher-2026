import { Client, Message } from 'discord.js-selfbot-v13';
import { logger } from '../logging/logger';

export function registerMessageEvents(client: Client): void {
	client.on('messageCreate', (message: Message) => {
		if (message.author.id !== client.user?.id) return;
		if (message.author.bot) return;

		logger.debug(`Message in ${message.guildId ?? 'DM'}: ${message.content.slice(0, 100)}`, 'MessageCreate');
	});
}
