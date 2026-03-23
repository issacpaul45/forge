import { initializeApp, getApps } from "firebase/app";
import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";

// Your web app's Firebase configuration
// MOCK DATA - To be replaced with actual Firebase config from console
const firebaseConfig = {
  apiKey: "mock-api-key-replace-me",
  authDomain: "sgcc-app.firebaseapp.com",
  projectId: "sgcc-app",
  storageBucket: "sgcc-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const requestNotificationPermission = async () => {
  try {
    const supported = await isSupported();
    if (!supported) {
      console.log("Firebase Messaging is not supported in this browser.");
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const messaging = getMessaging(app);
      // To get the VAPID key, go to Firebase Console -> Cloud Messaging -> Web configuration
      const token = await getToken(messaging, {
        vapidKey: "mock-vapid-key-replace-me-from-firebase-console"
      });
      console.log("Notification token:", token);
      // In a real app, send this token to the .NET backend API to save against the user profile
      return token;
    } else {
      console.log("Notification permission not granted");
      return null;
    }
  } catch (error) {
    console.error("Error getting notification permission:", error);
    return null;
  }
};

export const setupMessageListener = () => {
  isSupported().then((supported) => {
    if (supported) {
      const messaging = getMessaging(app);
      onMessage(messaging, (payload) => {
        console.log("Received foreground message:", payload);
        // Can show a custom toast or UI notification here
      });
    }
  });
};

export default app;
