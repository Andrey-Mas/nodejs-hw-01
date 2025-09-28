import { promises as fs } from 'fs';
import path from 'path';
import { DB_PATH } from '../constants/contacts.js';

export async function readContacts() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') {
      // якщо файлу/теки нема — створюємо
      await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
      await fs.writeFile(DB_PATH, '[]', 'utf8');
      return [];
    }
    throw err;
  }
}
