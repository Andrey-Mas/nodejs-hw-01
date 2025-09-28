import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export async function addOneContact() {
  const contacts = await readContacts();
  const newContact = createFakeContact();
  contacts.push(newContact);
  await writeContacts(contacts);
  return newContact;
}

// CLI
addOneContact()
  .then((c) => console.log('Added 1 contact:', c))
  .catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
