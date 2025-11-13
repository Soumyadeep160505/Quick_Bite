import { auth } from "../config/firebase.js";

const verifyFirebaseToken = async (token) => {
  try {
    const decoded = await auth.verifyIdToken(token);
    return decoded;
  } catch (err) {
    return null;
  }
};

export default verifyFirebaseToken;
