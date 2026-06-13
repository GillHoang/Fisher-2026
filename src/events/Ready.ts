import { Client, SpotifyRPC } from 'discord.js-selfbot-v13';
import { logger } from '../logging/logger';
import { storage } from '../services/StorageService';

export function registerReadyEvents(client: Client): void {
	client.on('ready', () => {
		const { user } = client;
		if (!user) return;

		logger.info(`Logged in as ${user.tag}`, 'Ready');

		storage.init();

		const lastCount = storage.get<number>('startCount') ?? 0;
		storage.set('startCount', lastCount + 1);
		void storage.save();

		const spotify = new SpotifyRPC(client)
			.setAssetsLargeImage('spotify:ab67616d00001e02768629f8bc5b39b68797d1bb') // Image ID
			.setAssetsSmallImage('spotify:ab6761610000f178049d8aeae802c96c8208f3b7') // Image ID
			.setAssetsLargeText('未来茶屋 (vol.1)') // Album Name
			.setState('Yunomi; Kizuna AI') // Artists
			.setDetails('ロボットハート') // Song name
			.setStartTimestamp(Date.now())
			.setEndTimestamp(Date.now() + 1_000 * (2 * 60 + 56)) // Song length = 2m56s
			.setSongId('667eE4CFfNtJloC6Lvmgrx') // Song ID
			.setAlbumId('6AAmvxoPoDbJAwbatKwMb9') // Album ID
			.setArtistIds('2j00CVYTPx6q9ANbmB2keb', '2nKGmC5Mc13ct02xAY8ccS'); // Artist IDs

		user.setPresence({ activities: [spotify] });
	});
}
