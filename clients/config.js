// Firebase web config for the Senba client portal.
// These values are not secret: access is enforced by Firestore security rules (see firestore.rules).
// Paste the config from Firebase > Project settings > Your apps > Web app.
export const firebaseConfig = {
  apiKey: "AIzaSyB02g0B9DMrELmLe-Teo4TKAim9d9ly9n8",
  authDomain: "senba-portal.firebaseapp.com",
  projectId: "senba-portal",
  storageBucket: "senba-portal.firebasestorage.app",
  messagingSenderId: "236462105079",
  appId: "1:236462105079:web:df44283e6c311d39c8cef2"
};
// The one account allowed to publish client data.
export const ADMIN_EMAIL = "tiarra@hellosenba.com";
export const isConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
