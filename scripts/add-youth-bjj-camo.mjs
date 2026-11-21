import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const sa = JSON.parse(readFileSync('C:/Users/XSilv/Downloads/christ-world-order-firebase-adminsdk-fbsvc-7c19f7917a.json', 'utf8'));
initializeApp({ credential: cert(sa), storageBucket: 'christ-world-order.firebasestorage.app' });

const db = getFirestore();
const bucket = getStorage().bucket();

const product = {
  name: "Youth BJJ Camo Shirt",
  description: "Represent the gentle art in the streets. The Youth BJJ Camo Shirt is built for the next generation of grapplers -- a bold camo JIU JITSU design on a black youth tee that holds up through every class, tournament, and car ride home. Lightweight and breathable with a clean fit, this shirt works on and off the mat. Whether your young athlete is drilling guard passes or repping their gym at school, this shirt makes the statement loud and clear. Sized for youth, built for competitors.",
  price: 29.99,
  tag: "New Drop",
  image: "",
  category: "kids",
  color: "Black",
  material: "100% Cotton",
  niche: "bjj",
  variants: {
    "Black-XS": "5465333171",
    "Black-S":  "5465333172",
    "Black-M":  "5465333173",
    "Black-L":  "5465333174",
    "Black-XL": "5465333175",
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Created:', ref.id);

const MOCKUPS_DIR = 'C:/Users/XSilv/Downloads/bjj-camo';
const files = readdirSync(MOCKUPS_DIR)
  .filter(f => f.endsWith('.png') || f.endsWith('.jpg'))
  .sort();

const urls = [];
for (const file of files) {
  const destPath = `teedropper/${ref.id}/${file}`;
  await bucket.upload(join(MOCKUPS_DIR, file), {
    destination: destPath,
    metadata: { cacheControl: 'public, max-age=31536000' },
  });
  await bucket.file(destPath).makePublic();
  urls.push(`https://storage.googleapis.com/christ-world-order.firebasestorage.app/${destPath}`);
  console.log('  Uploaded:', file);
}

const frontUrl = urls.find(u => u.includes('front')) || urls[0];
await ref.update({ image: frontUrl, additionalImages: urls });
console.log('Done. ID:', ref.id);
process.exit(0);
