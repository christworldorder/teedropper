import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'No Political Solution',
  description: "Some problems run deeper than any ballot box. The No Political Solution hoodie is for the ones who see past the noise and know where real change starts. Premium heavyweight fleece, double-lined hood, kangaroo pocket. Unisex sizing, runs true to size. 50% cotton, 50% polyester. Printed and shipped from the US in 5–10 business days.",
  price: 49.99,
  tag: 'New Drop',
  category: 'hoodies',
  color: 'Black',
  material: '50% cotton, 50% polyester',
  image: 'https://files.cdn.printful.com/files/ed8/ed8cb96178c234f9779f1145909b36d1_preview.png',
  variants: {
    S:     '5530142192',
    M:     '5530142193',
    L:     '5530142194',
    XL:    '5530142195',
    '2XL': '5530142196',
    '3XL': '5530142197',
    '4XL': '5530142198',
    '5XL': '5530142199',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added No Political Solution:', ref.id);
process.exit(0);
