import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultDatabasePath = path.resolve(__dirname, '../../data/newsletter.sqlite');
const databasePath = process.env.NEWSLETTER_DATABASE_PATH
	? path.resolve(process.env.NEWSLETTER_DATABASE_PATH)
	: defaultDatabasePath;

fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const database = new Database(databasePath);

database.exec(`
	CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		email TEXT NOT NULL COLLATE NOCASE UNIQUE,
		consent INTEGER NOT NULL CHECK (consent IN (0, 1)),
		created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
		updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
	);
`);

const insertSubscription = database.prepare(`
	INSERT INTO newsletter_subscriptions (email, consent)
	VALUES (?, 1)
	ON CONFLICT(email) DO UPDATE SET
		consent = 1,
		updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
`);

const countSubscription = database.prepare(`
	SELECT COUNT(*) AS count FROM newsletter_subscriptions WHERE email = ?
`);

export function storeNewsletterSubscription(email) {
	insertSubscription.run(email);
	return countSubscription.get(email).count > 0;
}

