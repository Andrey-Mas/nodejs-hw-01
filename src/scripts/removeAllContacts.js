import { writeContacts } from '../utils/writeContacts.js';

export async function removeAllContacts() {
  await writeContacts([]);
  return true;
}

// CLI
removeAllContacts()
  .then(() => console.log('All contacts removed.'))
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
