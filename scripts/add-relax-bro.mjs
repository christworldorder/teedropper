import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Relax Bro',
  description: "Take it down a notch. The Relax Bro tee is for the ones who move at their own pace and don't apologize for it. Premium heavyweight cotton, bold graphic, built for wherever the day takes you. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/aa2/aa220af8bd5045f5fd1a8852f00dd209_preview.png',
  variants: {
    XS:    '5530090108',
    S:     '5530090109',
    M:     '5530090110',
    L:     '5530090111',
    XL:    '5530090112',
    '2XL': '5530090113',
    '3XL': '5530090114',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Relax Bro:', ref.id);
process.exit(0);
