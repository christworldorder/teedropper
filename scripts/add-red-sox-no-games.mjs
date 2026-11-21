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
const localPath = "c:/Users/XSilv/Downloads/red sox-transparent.png";
const destPath = "teedropper/red-sox-no-games/red-sox-no-games-transparent.png";

console.log("Uploading transparent PNG to Firebase Storage...");
await bucket.upload(localPath, {
  destination: destPath,
  metadata: { cacheControl: "public, max-age=31536000" },
});
await bucket.file(destPath).makePublic();
const storageUrl = `https://storage.googleapis.com/christ-world-order.firebasestorage.app/${destPath}`;
console.log("Uploaded:", storageUrl);

// Printful thumbnail
const printfulThumb = "https://files.cdn.printful.com/files/d03/d0382f1e2ff2dc6fb31bd4f3dd22262c_preview.png";

const product = {
  name: "Red Sox No Games",
  description:
    "You lace up, you show up, you play the game no matter what. For the die-hard who bleeds Red Sox and never makes excuses. Wear it through the losses and the wins.",
  price: 29.99,
  tag: "New Drop",
  category: "mens",
  image: printfulThumb,
  colorImages: { Black: printfulThumb },
  additionalImages: [storageUrl],
  variants: {
    "Black-XS":  "5530197325",
    "Black-S":   "5530197326",
    "Black-M":   "5530197327",
    "Black-L":   "5530197328",
    "Black-XL":  "5530197329",
    "Black-2XL": "5530197330",
    "Black-3XL": "5530197331",
  },
  color: "Black",
  material: "100% Cotton",
  niche: "sports",
  createdAt: Date.now(),
};

const ref = await db.collection("teedropper_products").add(product);
console.log(`Added "Red Sox No Games": ${ref.id}`);
process.exit(0);
