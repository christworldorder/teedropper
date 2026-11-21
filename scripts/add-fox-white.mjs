import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Fox (White)',
  description: "Same wild energy, clean white canvas. The Fox tee in white features the bold ink-style graphic on a crisp premium tee — for the ones who stand out instead of blend in. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'White',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/f6b/f6b8f9b34a689ecd5e3123c67890c820_preview.png',
  variants: {
    XS:    '5530117562',
    S:     '5530117563',
    M:     '5530117564',
    L:     '5530117565',
    XL:    '5530117566',
    '2XL': '5530117567',
    '3XL': '5530117568',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Fox (White):', ref.id);
process.exit(0);
