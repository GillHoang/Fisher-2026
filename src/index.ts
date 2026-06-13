import { Client } from 'discord.js-selfbot-v13';
import 'dotenv/config';
import { Fisher } from './Fisher';

const client = new Client();

const fisher = new Fisher(client);

void fisher.start();
