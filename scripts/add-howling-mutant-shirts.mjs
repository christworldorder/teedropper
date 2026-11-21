/**
 * Adds the three Howling Mutant shirts to TeeDropper's Firestore collection.
 *
 * Printful store product IDs:
 *   Howling Mutant        — 477253135
 *   Howling Mutant Lore   — 477253371
 *   Howling Trinidad      — 477253941
 */

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const products = [
  {
    name: 'Howling Mutant',
    description: 'Something wild this way comes. The Howling Mutant tee is for the ones who never fit the mold and stopped trying. Bold graphic, heavyweight cotton, built to last. Premium unisex tee, true to size. 100% Cotton. Printed and shipped from the US in 5–10 business days.',
    price: 29.99,
    tag: 'New Drop',
    category: 'mens',
    color: 'Black',
    material: '100% Cotton',
    image: 'https://files.cdn.printful.com/files/766/7661f5f933266e6d52d9269affad2fb0_preview.png',
    variants: {
      XS:   '5529835807',
      S:    '5529835808',
      M:    '5529835809',
      L:    '5529835810',
      XL:   '5529835811',
      '2XL': '5529835812',
      '3XL': '5529835813',
    },
    createdAt: Date.now(),
  },
  {
    name: 'Howling Mutant Lore',
    description: 'Every legend has a lore. The Howling Mutant Lore tee drops the extended cut — same raw energy, deeper story. Heavyweight cotton, unisex cut, made for those who read between the lines. 100% Cotton. Printed and shipped from the US in 5–10 business days.',
    price: 29.99,
    tag: 'New Drop',
    category: 'mens',
    color: 'Black',
    material: '100% Cotton',
    image: 'https://files.cdn.printful.com/files/1b5/1b5f4dc3b09f12a0bca0cabc36c4b7c1_preview.png',
    variants: {
      XS:   '5529838445',
      S:    '5529838446',
      M:    '5529838447',
      L:    '5529838448',
      XL:   '5529838449',
      '2XL': '5529838450',
      '3XL': '5529838451',
    },
    createdAt: Date.now() + 1,
  },
  {
    name: 'Howling Trinidad',
    description: 'Island roots. Untamed spirit. The Howling Trinidad tee brings the heat from the Caribbean to the streets. Limited print, heavyweight cotton, made for the ones who carry their culture on their chest. 100% Cotton. Printed and shipped from the US in 5–10 business days.',
    price: 29.99,
    tag: 'New Drop',
    category: 'mens',
    color: 'Black',
    material: '100% Cotton',
    image: 'https://files.cdn.printful.com/files/b76/b765deaae7f0a7062053a62ac94b86c6_preview.png',
    variants: {
      XS:   '5529845215',
      S:    '5529845216',
      M:    '5529845217',
      L:    '5529845218',
      XL:   '5529845219',
      '2XL': '5529845220',
      '3XL': '5529845221',
    },
    createdAt: Date.now() + 2,
  },
];

for (const product of products) {
  const ref = await db.collection('teedropper_products').add(product);
  console.log(`Added "${product.name}": ${ref.id}`);
}

console.log('\nDone.');
process.exit(0);
