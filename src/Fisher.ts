import { Client } from 'discord.js-selfbot-v13';

export class Fisher {
	private isLoggedIn = false;

	public constructor(private readonly client: Client) {}

	public async start() {
		this.client.on('ready', () => {
			console.log(`Logged in as ${this.client.user?.tag}`);
		});

		await this.client.login(process.env.TOKEN);
		this.isLoggedIn = true;
	}
}
