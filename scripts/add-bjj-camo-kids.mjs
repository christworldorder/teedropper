import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const sa = JSON.parse(readFileSync('C:/Users/XSilv/Downloads/christ-world-order-firebase-adminsdk-fbsvc-7c19f7917a.json', 'utf8'));
initializeApp({ credential: cert(sa), storageBucket: 'christ-world-order.firebasestorage.app' });

const db = getFirestore();
const bucket = getStorage().bucket();

async function uploadDir(localDir, docId) {
  const files = readdirSync(localDir)
    .filter(f => f.endsWith('.png') || f.endsWith('.jpg'))
    .sort();
  const urls = [];
  for (const file of files) {
    const destPath = `teedropper/${docId}/${file}`;
    await bucket.upload(join(localDir, file), {
      destination: destPath,
      metadata: { cacheControl: 'public, max-age=31536000' },
    });
    await bucket.file(destPath).makePublic();
    urls.push(`https://storage.googleapis.com/christ-world-order.firebasestorage.app/${destPath}`);
    console.log('  Uploaded:', file);
  }
  return urls;
}

async function addProduct(product, mockupDir) {
  const ref = await db.collection('teedropper_products').add({ ...product, createdAt: Date.now() });
  console.log(`\nCreated [${product.name}] → ${ref.id}`);

  const urls = await uploadDir(mockupDir, ref.id);
  const frontUrl = urls.find(u => u.includes('front')) || urls[0];
  await ref.update({ image: frontUrl, additionalImages: urls });
  console.log(`  image: ${frontUrl}`);
  console.log(`  additionalImages: ${urls.length} total`);
  return ref.id;
}

// Youth BJJ Camo Shirt — sizes XS–XL
await addProduct({
  name: "Youth BJJ Camo Shirt",
  description: "Built for young grapplers who represent on and off the mat. The Youth BJJ Camo Shirt features bold camo lettering on a black jersey tee that holds up through every class, competition, and car ride home. Lightweight and breathable, it moves with your kid during warm-ups and looks sharp enough to wear all day. Whether they are just starting their jiu jitsu journey or already collecting taps, this shirt declares their identity loud and clear. A must-have for the young competitor who lives and breathes the gentle art.",
  price: 29.99,
  tag: "New Drop",
  image: "",
  category: "kids",
  color: "Black",
  material: "100% Polyester",
  niche: "bjj",
  variants: {
    "Black-XS": "5465273421",
    "Black-S":  "5465273422",
    "Black-M":  "5465273423",
    "Black-L":  "5465273424",
    "Black-XL": "5465273425",
  },
}, 'C:/Users/XSilv/Downloads/youth-bjj-camo');

// Toddler BJJ Camo Shirt — sizes 2/3/4/5-6
await addProduct({
  name: "Toddler BJJ Camo Shirt",
  description: "Start them young. The Toddler BJJ Camo Shirt is made for the tiniest warriors on the mat. Bold camo lettering on a soft black jersey tee, sized for toddlers who are already watching every roll and ready to join in. Comfortable enough for all-day wear and tough enough to survive the washing machine battle that follows every training session. A perfect gift for the jiu jitsu family raising the next generation of grapplers.",
  price: 29.99,
  tag: "New Drop",
  image: "",
  category: "kids",
  color: "Black",
  material: "100% Polyester",
  niche: "bjj",
  variants: {
    "Black-2":   "5465276135",
    "Black-3":   "5465276136",
    "Black-4":   "5465276137",
    "Black-5/6": "5465276138",
  },
}, 'C:/Users/XSilv/Downloads/kids-bjj-camo');

console.log('\nAll done.');
process.exit(0);
