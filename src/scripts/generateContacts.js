import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export async function generateContacts(amount = 1) {
  const n = Number(amount);
  if (!Number.isInteger(n) || n < 1) {
    throw new Error('Amount must be a positive integer');
  }
  const existing = await readContacts();
  const generated = Array.from({ length: n }, () => createFakeContact());
  await writeContacts(existing.concat(generated));
  return generated.length;
}

// CLI
const [, , amount] = process.argv;
generateContacts(amount ?? 1)
  .then((count) => console.log(`Generated and saved ${count} contacts.`))
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
