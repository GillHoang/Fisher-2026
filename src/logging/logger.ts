import * as fs from 'node:fs';
import * as path from 'node:path';
import { LogLevel } from '../types';
import { formatTime, getLogFileName } from '../utils/formatTime';

const LOG_DIR = path.join(process.cwd(), 'logs');
const LOG_LEVELS: Record<LogLevel, number> = {
	debug: 0,
	info: 1,
	warn: 2,
	error: 3,
	fatal: 4
};

const LEVEL_COLORS: Record<LogLevel, string> = {
	debug: '\x1b[36m',
	info: '\x1b[32m',
	warn: '\x1b[33m',
	error: '\x1b[31m',
	fatal: '\x1b[35m'
};

const RESET = '\x1b[0m';

class Logger {
	private currentLevel: LogLevel = 'info';
	private logStream: fs.WriteStream | null = null;

	public setLevel(level: LogLevel): void {
		this.currentLevel = level;
	}

	private shouldLog(level: LogLevel): boolean {
		return LOG_LEVELS[level] >= LOG_LEVELS[this.currentLevel];
	}

	private ensureLogDir(): void {
		if (!fs.existsSync(LOG_DIR)) {
			fs.mkdirSync(LOG_DIR, { recursive: true });
		}
	}

	private getStream(): fs.WriteStream {
		if (!this.logStream) {
			this.ensureLogDir();
			const fileName = getLogFileName();
			const filePath = path.join(LOG_DIR, fileName);
			this.logStream = fs.createWriteStream(filePath, { flags: 'a' });
		}
		return this.logStream;
	}

	private formatMessage(level: LogLevel, message: string, context?: string): string {
		const timestamp = formatTime();
		const ctx = context ? ` [${context}]` : '';
		return `[${timestamp}] [${level.toUpperCase()}]${ctx} ${message}`;
	}

	private write(level: LogLevel, message: string, context?: string): void {
		if (!this.shouldLog(level)) return;

		const formatted = this.formatMessage(level, message, context);
		const color = LEVEL_COLORS[level];

		console.log(`${color}${formatted}${RESET}`);

		try {
			this.getStream().write(formatted + '\n');
		} catch {
			// Silently fail file logging
		}
	}

	public debug(message: string, context?: string): void {
		this.write('debug', message, context);
	}

	public info(message: string, context?: string): void {
		this.write('info', message, context);
	}

	public warn(message: string, context?: string): void {
		this.write('warn', message, context);
	}

	public error(message: string, context?: string): void {
		this.write('error', message, context);
	}

	public fatal(message: string, context?: string): void {
		this.write('fatal', message, context);
	}

	public close(): void {
		if (this.logStream) {
			this.logStream.end();
			this.logStream = null;
		}
	}
}

export const logger = new Logger();
