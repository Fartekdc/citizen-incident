// Import Firebase config from your console
const firebaseConfig = {
  apiKey: "AIzaSyAYjIWpROyTrHMeAVcLZR3YM_Hk9BvlNIo",
  authDomain: "citizen-report-3afdc.firebaseapp.com",
  projectId: "citizen-report-3afdc",
  storageBucket: "citizen-report-3afdc.appspot.com",
  messagingSenderId: "794611828429",
  appId: "1:794611828429:web:160fc1efab9e0be3008b84",
  measurementId: "G-68QEJ0V4NY"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// const messaging = firebase.messaging();

// // Request permission
// messaging.requestPermission()
//   .then(() => messaging.getToken())
//   .then(token => {
//     console.log("FCM Token:", token);
//     // Save token in Firestore under user profile
//     const user = auth.currentUser;
//     if (user) {
//       db.collection("users").doc(user.uid).update({ fcmToken: token });
//     }
//   })
//   .catch(err => {
//     console.error("Permission denied", err);
//   });