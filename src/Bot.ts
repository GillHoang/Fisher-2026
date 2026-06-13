import { Client } from 'discord.js-selfbot-v13';
import { configService } from './config';
import { logger } from './logging/logger';
import { registerAllEvents } from './events';
import { setupGracefulShutdown } from './utils/gracefulShutdown';

export class Bot {
	private readonly client: Client;

	public constructor(client?: Client) {
		this.client = client ?? new Client();
	}

	public async start(): Promise<void> {
		const config = configService.load();
		logger.setLevel(config.logLevel);

		logger.info('Starting Fisher Selfbot...', 'Bot');

		setupGracefulShutdown(this.client);
		registerAllEvents(this.client);

		await this.client.login(config.token);
	}

	public stop(): void {
		logger.info('Stopping bot...', 'Bot');
		this.client.destroy();
	}
}
