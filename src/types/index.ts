export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export interface BotConfig {
	token: string;
	ownerId: string;
	logLevel: LogLevel;
}

export interface StorageData {
	[key: string]: unknown;
}

export interface EventContext {
	module: string;
}

export interface LoggerOptions {
	level: LogLevel;
	context?: string;
}
