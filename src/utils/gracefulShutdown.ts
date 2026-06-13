import { Client } from 'discord.js-selfbot-v13';
import { logger } from '../logging/logger';
import { storage } from '../services/StorageService';

let isShuttingDown = false;

export function setupGracefulShutdown(client: Client): void {
	const shutdown = async (signal: string) => {
		if (isShuttingDown) return;
		isShuttingDown = true;

		logger.info(`Received ${signal}, shutting down gracefully...`);

		try {
			await storage.save();
			logger.info('Data saved successfully.');
		} catch (err) {
			logger.error('Failed to save data during shutdown', 'gracefulShutdown');
		}

		try {
			client.destroy();
			logger.info('Discord client destroyed.');
		} catch (err) {
			logger.error('Failed to destroy client', 'gracefulShutdown');
		}

		logger.info('Shutdown complete. Goodbye!');
		process.exit(0);
	};

	process.on('SIGINT', () => shutdown('SIGINT'));
	process.on('SIGTERM', () => shutdown('SIGTERM'));
}
