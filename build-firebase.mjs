import { writeFileSync } from 'node:fs';

const raw = process.env.PUBLIC_FIREBASE_WEB_CONFIG;
if (!raw) throw new Error('Set PUBLIC_FIREBASE_WEB_CONFIG to the Firebase web app JSON in Netlify.');

let config;
try {
    config = JSON.parse(raw);
} catch {
    throw new Error('PUBLIC_FIREBASE_WEB_CONFIG must be valid JSON.');
}

// Only Firebase browser settings may be published.
const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
const allowed = [...required, 'storageBucket', 'messagingSenderId', 'measurementId', 'databaseURL'];
if (required.some(key => !config?.[key]) ||
    Object.entries(config).some(([key, value]) => !allowed.includes(key) || typeof value !== 'string')) {
    throw new Error('Expected Firebase Web App settings. Check the fields against firebase-config.example.js.');
}

writeFileSync('firebase-config.js', `import { initializeApp } from './js/firebase/firebase-app.js';
import { getAuth } from './js/firebase/firebase-auth.js';
import { getFirestore } from './js/firebase/firebase-firestore.js';

export const app = initializeApp(${JSON.stringify(config, null, 4)});
export const auth = getAuth(app);
export const db = getFirestore(app);
export {
    addDoc, collection, doc, getDoc, getDocs, limit, orderBy, query,
    runTransaction, serverTimestamp, setDoc, updateDoc, where
} from './js/firebase/firebase-firestore.js';
`);
