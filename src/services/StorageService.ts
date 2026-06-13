import * as fs from 'node:fs';
import * as path from 'node:path';
import { StorageData } from '../types';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

function safeParse(raw: string): StorageData {
	try {
		const parsed = JSON.parse(raw);
		if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
			return parsed as StorageData;
		}
		return {};
	} catch {
		return {};
	}
}

class StorageService {
	private data: StorageData = {};
	private dirty = false;

	public init(): void {
		if (!fs.existsSync(DATA_DIR)) {
			fs.mkdirSync(DATA_DIR, { recursive: true });
		}

		if (fs.existsSync(STORE_FILE)) {
			const raw = fs.readFileSync(STORE_FILE, 'utf-8');
			this.data = safeParse(raw);
		}

		setInterval(() => {
			if (this.dirty) {
				this.saveSync();
			}
		}, 30_000);
	}

	public get<T>(key: string, fallback?: T): T | undefined {
		const value = this.data[key];
		if (value === undefined) return fallback;
		return value as T;
	}

	public set(key: string, value: unknown): void {
		this.data[key] = value;
		this.dirty = true;
	}

	public delete(key: string): void {
		delete this.data[key];
		this.dirty = true;
	}

	public has(key: string): boolean {
		return key in this.data;
	}

	public save(): Promise<void> {
		return new Promise((resolve, reject) => {
			if (!fs.existsSync(DATA_DIR)) {
				fs.mkdirSync(DATA_DIR, { recursive: true });
			}
			fs.writeFile(STORE_FILE, JSON.stringify(this.data, null, 2), (err) => {
				if (err) reject(err);
				else {
					this.dirty = false;
					resolve();
				}
			});
		});
	}

	public getAll(): StorageData {
		return { ...this.data };
	}

	private saveSync(): void {
		try {
			if (!fs.existsSync(DATA_DIR)) {
				fs.mkdirSync(DATA_DIR, { recursive: true });
			}
			fs.writeFileSync(STORE_FILE, JSON.stringify(this.data, null, 2));
			this.dirty = false;
		} catch {
			// Silently fail
		}
	}
}

export const storage = new StorageService();
