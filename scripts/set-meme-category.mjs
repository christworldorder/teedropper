import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const ids = [
  'Usw3bQBQmI8ItO6Ma088', // Howling Mutant
  '9LGi5QelDimb6rxHBqsG', // Howling Mutant Lore
  '2ob0txC8W7cX24uszmnh', // Howling Trinidad
];

for (const id of ids) {
  await db.collection('teedropper_products').doc(id).update({ category: 'meme' });
  console.log(`Updated ${id} → meme`);
}

console.log('Done.');
process.exit(0);
