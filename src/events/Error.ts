import { Client } from 'discord.js-selfbot-v13';
import { logger } from '../logging/logger';

export function registerErrorEvents(client: Client): void {
	process.on('uncaughtException', (error) => {
		logger.fatal(`Uncaught Exception: ${error.message}\n${error.stack}`, 'Error');
	});

	process.on('unhandledRejection', (reason) => {
		logger.error(`Unhandled Rejection: ${reason}`, 'Error');
	});

	client.on('error', (error) => {
		logger.error(`Discord client error: ${error.message}`, 'Error');
	});

	client.on('shardError', (error, shardId) => {
		logger.error(`Shard ${shardId} error: ${error.message}`, 'Error');
	});
}
