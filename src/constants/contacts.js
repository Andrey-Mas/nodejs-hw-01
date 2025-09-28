import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** Абсолютний шлях до файлу бази */
export const DB_PATH = path.resolve(__dirname, '..', 'db', 'db.json');
