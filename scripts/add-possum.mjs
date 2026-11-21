import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Possum',
  description: "Unhinged. Unbothered. Absolutely feral. The Possum tee is for the ones who play dead when they have to and come back swinging when it counts. Bold ink-style graphic on a premium heavyweight tee. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/e15/e15fe7de1b25c8e83e82380a2fd664bc_preview.png',
  variants: {
    XS:    '5530125351',
    S:     '5530125352',
    M:     '5530125353',
    L:     '5530125354',
    XL:    '5530125355',
    '2XL': '5530125356',
    '3XL': '5530125357',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Possum:', ref.id);
process.exit(0);
