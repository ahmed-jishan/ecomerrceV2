// ⚡ Zero Firebase imports at module level. Everything is lazy.
// This file will NEVER crash the app.

export let db: any = null;
export let storage: any = null;
export let auth: any = null;

let initialized = false;

export async function initFirebase() {
  if (initialized) return;
  initialized = true;

  if (typeof window === 'undefined') return;

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  
  if (!apiKey || !projectId) {
    console.warn('Firebase: Missing API key or Project ID');
    return;
  }

  try {
    const { initializeApp, getApps, getApp } = await import('firebase/app');
    const { getFirestore } = await import('firebase/firestore');
    const { getStorage } = await import('firebase/storage');
    const { getAuth } = await import('firebase/auth');

    const app = getApps().length === 0
      ? initializeApp({
          apiKey,
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
          projectId,
          storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
          messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
        })
      : getApp();

    db = getFirestore(app);
    storage = getStorage(app);
    auth = getAuth(app);
  } catch (err) {
    console.warn('Firebase init failed:', err);
  }
}

export default { initFirebase };