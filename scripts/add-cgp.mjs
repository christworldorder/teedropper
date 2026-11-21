import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';

const env = readFileSync('.env.prod2', 'utf8');
const match = env.match(/FIREBASE_SERVICE_ACCOUNT='(.+?)'\s*$/ms) || env.match(/FIREBASE_SERVICE_ACCOUNT=(.+)/);
const serviceAccount = JSON.parse(match[1].replace(/\\n/g, '\n'));

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: "Certified Guard Puller",
  description: "For the guy who hits guard before the handshake is done. Jiu jitsu lifestyle tee for the mat rat who owns it.",
  price: 29.99,
  image: "/unisex-cvc-t-shirt-black-front-6a83a5d0a0631.webp",
  additionalImages: [
    "/unisex-cvc-t-shirt-black-front-6a83a5d0a01a1.webp",
    "/unisex-cvc-t-shirt-black-back-6a83a5d0a07e4.webp",
    "/unisex-cvc-t-shirt-black-back-6a83a5d0a04ab.webp",
  ],
  tag: "Jiu Jitsu",
  category: "mens",
  color: "Black",
  material: "CVC blend (52% cotton, 48% polyester)",
  variants: {
    "XS": "5444699414",
    "S":  "5444699415",
    "M":  "5444699416",
    "L":  "5444699417",
    "XL": "5444699418",
    "2XL":"5444699419",
    "3XL":"5444699420",
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added:', ref.id);
process.exit(0);
