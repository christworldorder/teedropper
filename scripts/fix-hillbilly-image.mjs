import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const url = 'https://files.cdn.printful.com/files/b37/b37651c01036dfc33745a0d54c7898c2_preview.png';

await db.collection('teedropper_products').doc('z3En6d1rd9silqnDo3rl').update({ image: url });
console.log('Updated image URL');
process.exit(0);
