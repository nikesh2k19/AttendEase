import { initializeApp, getApp, getApps } from 'firebase/app';

const firebaseConfig = {
  "projectId": "attendease-alxx1",
  "appId": "1:1056635859415:web:db61f9bfde02e906da5b92",
  "storageBucket": "attendease-alxx1.firebasestorage.app",
  "apiKey": "AIzaSyArzD0ePNZIzukyHXLH3zV0l2EF8MUXA3g",
  "authDomain": "attendease-alxx1.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "1056635859415"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
