import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { readFileSync } from "fs";

const sa = JSON.parse(
  readFileSync("c:/Users/XSilv/Downloads/christ-world-order-firebase-adminsdk-fbsvc-7c19f7917a.json", "utf8")
);
initializeApp({
  credential: cert(sa),
  storageBucket: "christ-world-order.firebasestorage.app",
});
const db = getFirestore();
const bucket = getStorage().bucket();

// Upload transparent PNG
const localPath = "c:/Users/XSilv/Downloads/yankees-transparent.png";
const destPath = "teedropper/yankees-world-series-champs/yankees-transparent.png";

console.log("Uploading transparent PNG...");
await bucket.upload(localPath, {
  destination: destPath,
  metadata: { cacheControl: "public, max-age=31536000" },
});
await bucket.file(destPath).makePublic();
const storageUrl = `https://storage.googleapis.com/christ-world-order.firebasestorage.app/${destPath}`;
console.log("Uploaded:", storageUrl);

const product = {
  name: "Yankees World Series Champs 2026",
  description:
    "27 rings and counting. The Yankees are World Series Champs 2026 and this tee is proof you were there for it. Rep the Bronx Bombers and the greatest dynasty in baseball history.",
  price: 29.99,
  tag: "New Drop",
  category: "meme",
  image: storageUrl,
  colorImages: { Black: storageUrl },
  additionalImages: [storageUrl],
  variants: {
    "Black-XS":  "5530203946",
    "Black-S":   "5530203947",
    "Black-M":   "5530203948",
    "Black-L":   "5530203949",
    "Black-XL":  "5530203950",
    "Black-2XL": "5530203951",
    "Black-3XL": "5530203952",
  },
  color: "Black",
  material: "100% Cotton",
  niche: "sports",
  createdAt: Date.now(),
};

const ref = await db.collection("teedropper_products").add(product);
console.log(`Added "Yankees World Series Champs 2026": ${ref.id}`);
process.exit(0);
