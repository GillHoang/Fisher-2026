import type { BotConfig, LogLevel } from '../types';

class ConfigService {
	private config: BotConfig | null = null;

	public load(): BotConfig {
		const token = process.env['TOKEN'];
		if (!token) {
			throw new Error('TOKEN environment variable is required');
		}

		const rawLogLevel = process.env['LOG_LEVEL'];
		let logLevel: LogLevel = 'info';
		if (rawLogLevel) {
			if (rawLogLevel === 'debug' || rawLogLevel === 'info' || rawLogLevel === 'warn' || rawLogLevel === 'error' || rawLogLevel === 'fatal') {
				logLevel = rawLogLevel;
			} else {
				throw new Error(`Invalid LOG_LEVEL: ${rawLogLevel}`);
			}
		}

		this.config = {
			token,
			ownerId: process.env['OWNER_ID'] ?? '',
			logLevel
		};

		return this.config;
	}

	public get(): BotConfig {
		if (!this.config) {
			throw new Error('Config not loaded. Call load() first.');
		}
		return this.config;
	}
}

export const configService = new ConfigService();
