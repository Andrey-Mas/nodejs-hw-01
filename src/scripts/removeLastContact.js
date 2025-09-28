import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export async function removeLastContact() {
  const contacts = await readContacts();
  if (contacts.length === 0) return null;
  const removed = contacts.pop();
  await writeContacts(contacts);
  return removed;
}

// CLI
removeLastContact()
  .then((removed) => {
    if (!removed) console.log('Nothing to remove — list is empty.');
    else console.log('Removed last contact:', removed);
  })
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
