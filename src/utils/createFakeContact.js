import { faker } from '@faker-js/faker';

export function createFakeContact() {
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    phone: faker.phone.number(), // при бажанні задай формат
    email: faker.internet.email(),
    job: faker.person.jobTitle(),
  };
}
