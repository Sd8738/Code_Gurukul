// Firebase Configuration and Initialization for Code Gurukul

const firebaseConfig = {
  apiKey: "AIzaSyDkLD5gO7qnUe4YkqFH32aUGSbYdnWlqmQ",
  authDomain: "code-gurukul-d9dfb.firebaseapp.com",
  projectId: "code-gurukul-d9dfb",
  storageBucket: "code-gurukul-d9dfb.firebasestorage.app",
  messagingSenderId: "490141449234",
  appId: "1:490141449234:web:2f117e251329089421accb",
  measurementId: "G-2BPMT6T2WQ"
};

// Initialize Firebase App
firebase.initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();
