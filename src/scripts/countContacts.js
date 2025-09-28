import { readContacts } from '../utils/readContacts.js';

export async function countContacts() {
  const contacts = await readContacts();
  return contacts.length;
}

// CLI
countContacts()
  .then((n) => console.log(`Count: ${n}`))
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
