import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const serviceAccount = JSON.parse(readFileSync('C:/Users/XSilv/Downloads/christ-world-order-firebase-adminsdk-fbsvc-7c19f7917a.json', 'utf8'));

initializeApp({
  credential: cert(serviceAccount),
  storageBucket: 'christ-world-order.firebasestorage.app',
});

const db = getFirestore();
const bucket = getStorage().bucket();

// Step 1: Add product to Firestore
const product = {
  name: "Jiujitsu Camo Rash Guard",
  description: "Train hard, look sharp. The Jiujitsu Camo Rash Guard is built for grapplers who take their game seriously. Featuring a bold all-over camo print with JIUJITSU lettering across the chest, this rash guard is designed to move with you through every roll, drill, and live round. The lightweight recycled polyester fabric keeps you cool under pressure while the compression fit reduces skin exposure and mat burn. Whether you are drilling takedowns, grinding through guard work, or warming up before class, this rash guard delivers performance and style in equal measure. Wear it under a gi or as a no-gi top -- it holds its shape wash after wash. A statement piece for serious competitors and faithful grapplers alike.",
  price: 59.99,
  tag: "New Drop",
  image: "https://files.cdn.printful.com/files/620/6200e382ba2852845464958435957f15_preview.png",
  category: "rashguard-mens",
  color: "White",
  material: "100% Recycled Polyester",
  niche: "bjj",
  variants: {
    "Camo-2XS": "5465194605",
    "Camo-XS":  "5465194606",
    "Camo-S":   "5465194607",
    "Camo-M":   "5465194608",
    "Camo-L":   "5465194609",
    "Camo-XL":  "5465194610",
    "Camo-2XL": "5465194611",
    "Camo-3XL": "5465194612",
    "Camo-4XL": "5465194613",
    "Camo-5XL": "5465194614",
    "Camo-6XL": "5465194615",
  },
  createdAt: Date.now(),
};

const ref = await db.collection('teedropper_products').add(product);
const docId = ref.id;
console.log('Created Firestore doc:', docId);

// Step 2: Upload mockup images from the extracted zip
const MOCKUPS_DIR = 'C:/Users/XSilv/Downloads/jj-camo-rashguard';
const files = readdirSync(MOCKUPS_DIR)
  .filter(f => f.endsWith('.png') || f.endsWith('.jpg'))
  .sort();

console.log(`Uploading ${files.length} mockup images...`);
const urls = [];

for (const file of files) {
  const localPath = join(MOCKUPS_DIR, file);
  const destPath = `teedropper/${docId}/${file}`;
  await bucket.upload(localPath, {
    destination: destPath,
    metadata: { cacheControl: 'public, max-age=31536000' },
  });
  await bucket.file(destPath).makePublic();
  const url = `https://storage.googleapis.com/christ-world-order.firebasestorage.app/${destPath}`;
  urls.push(url);
  console.log('  Uploaded:', file);
}

// Step 3: Update product with real image URLs
// First front image as main, all as additionalImages
const frontImages = urls.filter(u => u.includes('front'));
const mainImage = frontImages[0] || urls[0];

await ref.update({
  image: mainImage,
  additionalImages: urls,
});

console.log('\nProduct updated with images:');
console.log('  main image:', mainImage);
console.log('  additionalImages:', urls.length, 'total');
console.log('\nDone. Firestore ID:', docId);
process.exit(0);
