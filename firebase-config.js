// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 1. REPLACE WITH YOUR FIREBASE CONFIG
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 2. SHOP SETTINGS (EDIT THESE FOR YOUR MOM)
export const SHOP_CONFIG = {
  shopName: "Velvet Stem Studio",
  sellerWhatsApp: "60198281317", // Replace with your mom's WhatsApp number
  adminPin: "1234",              // Simple PIN for admin.html
  deliveryFee: 12                // Flat local delivery fee in RM
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);