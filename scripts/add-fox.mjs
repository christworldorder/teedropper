import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Fox',
  description: "Wild, sharp, and not to be underestimated. The Fox tee features a bold ink-style graphic built for the ones who move fast and think faster. Premium heavyweight cotton, true to size. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/4d2/4d234542d9a9ce8fa07cb010f4e25b71_preview.png',
  variants: {
    XS:    '5530116542',
    S:     '5530116543',
    M:     '5530116544',
    L:     '5530116545',
    XL:    '5530116546',
    '2XL': '5530116547',
    '3XL': '5530116548',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Fox:', ref.id);
process.exit(0);
