export const Firebase = {
  apiKey: 'AAAAAAAAAAAA-XXXXXXXXXXXXXX',
  authDomain: 'PROJECT.firebaseapp.com',
  projectId: 'PROJECT',
  storageBucket: 'PROJECT.firebasestorage.app',
  messagingSenderId: '1234567890',
  appId: '1:1234567890:web:xxxxxxxxxxxxx',
  measurementId: 'G-XXXXXXXXXX',
};

// The account the server runs as: config.service_account in package.json.
export const ServiceAccount = `app-server@${Firebase.projectId}.iam.gserviceaccount.com`;
