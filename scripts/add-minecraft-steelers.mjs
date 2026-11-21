import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Minecraft / Steelers',
  description: "Two worlds collide. The Minecraft Steelers tee is for the ones who build by day and bleed black and gold on game day. Bold graphic, premium heavyweight tee, zero apologies. 100% Cotton. Printed and shipped from the US in 5–10 business days.",
  price: 29.99,
  tag: 'New Drop',
  category: 'meme',
  color: 'Black',
  material: '100% Cotton',
  image: 'https://files.cdn.printful.com/files/2a4/2a458f8cd83472cddee9a3cfa0b0646b_preview.png',
  variants: {
    XS:    '5530131858',
    S:     '5530131860',
    M:     '5530131861',
    L:     '5530131862',
    XL:    '5530131863',
    '2XL': '5530131864',
    '3XL': '5530131865',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added Minecraft / Steelers:', ref.id);
process.exit(0);
