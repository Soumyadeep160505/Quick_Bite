import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load admin SDK JSON manually
const servicePath = path.join(__dirname, "quickbite-4defe-firebase-adminsdk.json");
const serviceAccount = JSON.parse(fs.readFileSync(servicePath, "utf-8"));

// ✅ Initialize admin
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export const auth = admin.auth();      // ✅ must export like this
export const db = admin.firestore();   // ✅ must export like this
