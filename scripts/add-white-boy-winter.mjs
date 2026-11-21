import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'White Boy Winter',
  description: "It's that time of year. The White Boy Winter hoodie is bold, unbothered, and built for the cold. Premium heavyweight fleece, double-lined hood, kangaroo pocket — everything you need to survive the season in style. Unisex sizing, runs true to size. 50% cotton, 50% polyester. Printed and shipped from the US in 5–10 business days.",
  price: 49.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '50% cotton, 50% polyester',
  image: 'https://files.cdn.printful.com/files/6a5/6a541265bd1d17e79f6b9aaccd3cf45d_preview.png',
  variants: {
    S:     '5530137782',
    M:     '5530137783',
    L:     '5530137784',
    XL:    '5530137785',
    '2XL': '5530137786',
    '3XL': '5530137787',
    '4XL': '5530137788',
    '5XL': '5530137789',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added White Boy Winter:', ref.id);
process.exit(0);
