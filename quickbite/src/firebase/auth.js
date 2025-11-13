import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";

import { auth } from "./firebaseConfig";

// ✅ SIGNUP
export const signupUser = async (email, password, fullName) => {
  const userCred = await createUserWithEmailAndPassword(auth, email, password);

  await updateProfile(userCred.user, {
    displayName: fullName,
  });

  return userCred.user;
};

// ✅ LOGIN
export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// ✅ LOGOUT
export const logoutUser = () => signOut(auth);

// ✅ LISTEN TO USER AUTH STATE
export const observeAuthState = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// ✅ This replaces Firestore fetch (NO FIRESTORE)
export const getUserProfile = () => {
  const user = auth.currentUser;
  if (!user) return null;

  return {
    uid: user.uid,
    email: user.email,
    fullName: user.displayName || "User",
  };
};
