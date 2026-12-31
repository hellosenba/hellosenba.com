// Firebase web config for the Senba client portal.
// These values are not secret: access is enforced by Firestore security rules (see firestore.rules).
// Paste the config from Firebase > Project settings > Your apps > Web app.
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
// The one account allowed to publish client data.
export const ADMIN_EMAIL = "tiarra@hellosenba.com";
export const isConfigured = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
