// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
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
  sellerWhatsApp: "60198281317", // Replace with your mom's real number
  adminPin: "76126112",              // Change to your mom's preferred PIN
  deliveryFee: 12
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);