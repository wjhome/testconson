import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';

//dev
// const config = {
//   apiKey: 'AIzaSyABjEPj1G2kMsFuIzl_fKyQ3_OGamwz05E',
//   authDomain: 'conson-dev.firebaseapp.com',
//   projectId: 'conson-dev',
//   storageBucket: 'conson-dev.firebasestorage.app',
//   messagingSenderId: '672857808499',
//   appId: '1:672857808499:web:222621420bfcb351bf5406',
// };

const config = {
  apiKey: 'AIzaSyARmhBjjKgFRxt44TobV38Xg3TQ-091ajI',
  authDomain: 'conson-prod.firebaseapp.com',
  projectId: 'conson-prod',
  storageBucket: 'conson-prod.firebasestorage.app',
  messagingSenderId: '935600852697',
  appId: '1:935600852697:web:447009ff1671b8378878c8',
};

firebase.initializeApp(config);

export const auth = firebase.auth();
export const db = firebase.firestore();
export const storage = firebase.storage();
