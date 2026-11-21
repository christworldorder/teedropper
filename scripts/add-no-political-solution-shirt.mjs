import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'No Political Solution',
  description: "Some problems run deeper than any ballot box. The No Political Solution tee is for the ones who see past the noise and know where real change starts. Premium heavyweight cotton, bold graphic, true to size. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'mens',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/72b/72b746b17d5da7875d4e28b85d22191a_preview.png',
  variants: {
    XS:    '5530143402',
    S:     '5530143403',
    M:     '5530143404',
    L:     '5530143405',
    XL:    '5530143406',
    '2XL': '5530143407',
    '3XL': '5530143408',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added No Political Solution shirt:', ref.id);
process.exit(0);
