import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const serviceAccount = require('C:/Users/XSilv/Downloads/service-account.json');

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const product = {
  name: 'Hillbilly',
  description: 'Hillbilly. Proud of where you come from, unbothered by what they think about it. Built tough, raised right, and not apologizing for any of it. This one is for the ones who work with their hands, live by their word, and still say grace before supper. Premium heavyweight tee, soft feel, true to size.',
  price: 29.99,
  image: 'https://files.cdn.printful.com/files/b37/b37651c01036dfc33745a0d54c7898c2_thumb.png',
  tag: 'New Drop',
  category: 'mens',
  color: 'Black',
  material: '100% Cotton',
  variants: {
    'XS': '5503017487',
    'S': '5503017488',
    'M': '5503017489',
    'L': '5503017490',
    'XL': '5503017491',
    '2XL': '5503017492',
    '3XL': '5503017493',
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
console.log('Added:', ref.id);
process.exit(0);
