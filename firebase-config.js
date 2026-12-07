// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA_mqsFDcE_wcygwXvhKtU5m_ONYx4suQE",
  authDomain: "velvet-stem-studio.firebaseapp.com",
  projectId: "velvet-stem-studio",
  storageBucket: "velvet-stem-studio.firebasestorage.app",
  messagingSenderId: "119331715076",
  appId: "1:119331715076:web:da41412ada6f50566d9d51"
};

export const SHOP_CONFIG = {
  shopName: "Velvet Stem Studio",
  sellerWhatsApp: "60198281317", // Mom's WhatsApp (no + or dashes)
  adminPin: "76126112", // Admin PIN for accessing admin features
  deliveryFee: 12
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);