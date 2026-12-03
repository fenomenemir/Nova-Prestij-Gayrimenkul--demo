import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';

// In AI Studio, the config is injected into firebase-applet-config.json
// We will use a dynamic import or a safe check
let db: any;
let auth: any;

const initFirebase = async () => {
  try {
    const response = await fetch('/firebase-applet-config.json');
    if (!response.ok) throw new Error('Config not found');
    const firebaseConfig = await response.json();
    
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    auth = getAuth(app);

    // Test connection
    await getDocFromServer(doc(db, 'test', 'connection')).catch(() => {
      console.warn('Firebase connection test failed - this is expected if rules are not yet deployed.');
    });
  } catch (error) {
    console.error('Firebase initialization error:', error);
  }
};

initFirebase();

export { db, auth };
