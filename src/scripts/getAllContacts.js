import { readContacts } from '../utils/readContacts.js';

export async function getAllContacts() {
  return readContacts();
}

// CLI
getAllContacts()
  .then((list) => {
    console.log(`Total: ${list.length}`);
    console.log(list);
  })
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
