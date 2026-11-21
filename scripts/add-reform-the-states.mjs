import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Reform the States',
  description: 'Reform the States. A bold call to action for those who believe real change starts from the ground up, state by state, community by community, built on faith and unshakeable conviction. The federal machine does not save you. Reform begins with the people who show up, speak up, and stand firm. Wear it loud. Premium heavyweight tee, soft feel, true to size.',
  price: 29.99,
  image: 'https://files.cdn.printful.com/files/857/8571074078798229c75104b4d1d685b1_preview.png',
  tag: 'New Drop',
  category: 'mens',
  color: 'Black, White',
  material: '100% Cotton',
  variants: {
    'Black-XS': '5503000884',
    'Black-S': '5503000885',
    'Black-M': '5503000886',
    'Black-L': '5503000887',
    'Black-XL': '5503000888',
    'Black-2XL': '5503000889',
    'Black-3XL': '5503000890',
    'White-XS': '5503000891',
    'White-S': '5503000892',
    'White-M': '5503000893',
    'White-L': '5503000894',
    'White-XL': '5503000895',
    'White-2XL': '5503000896',
    'White-3XL': '5503000897',
  },
  colorImages: {
    Black: 'https://files.cdn.printful.com/files/857/8571074078798229c75104b4d1d685b1_preview.png',
    White: 'https://files.cdn.printful.com/files/857/8571074078798229c75104b4d1d685b1_preview.png',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added:', ref.id);
process.exit(0);
