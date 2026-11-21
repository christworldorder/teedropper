import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Muscle Skull',
  description: "Train hard. Look dangerous. The Muscle Skull tee is for the ones who put in the work and wear it like a warning. Bold graphic, premium heavyweight cotton, built to last. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'mens',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/afe/afed59040f8bb9b8e31f9ccae379cae3_preview.png',
  variants: {
    S:     '5518206976',
    M:     '5518206977',
    L:     '5518206978',
    XL:    '5518206979',
    '2XL': '5518206980',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Muscle Skull:', ref.id);
process.exit(0);
