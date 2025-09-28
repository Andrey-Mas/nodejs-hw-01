import { promises as fs } from 'fs';
import path from 'path';
import { DB_PATH } from '../constants/contacts.js';

export async function writeContacts(contacts) {
  if (!Array.isArray(contacts)) {
    throw new TypeError('writeContacts expects an array');
  }
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  const json = JSON.stringify(contacts, null, 2);
  await fs.writeFile(DB_PATH, json, 'utf8');
}
