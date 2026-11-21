import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Laughing Cow',
  description: "She knows something you don't. The Laughing Cow tee is unhinged, unbothered, and absolutely not sorry about it. Premium heavyweight tee, bold graphic, made for people who get the joke. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/ada/adadfc118b233fcb927887ab4258d024_preview.png',
  variants: {
    XS:    '5530078998',
    S:     '5530078999',
    M:     '5530079000',
    L:     '5530079001',
    XL:    '5530079002',
    '2XL': '5530079003',
    '3XL': '5530079004',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Laughing Cow:', ref.id);
process.exit(0);
