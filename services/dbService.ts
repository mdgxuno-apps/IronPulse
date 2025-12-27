import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import { UserProfile } from "../types";

export const dbService = {
  saveProfile: async (userId: string, data: UserProfile) => {
    try {
      await setDoc(doc(db, 'users', userId), data, { merge: true });
    } catch (e) {
      console.error("Failed to save profile to Firestore", e);
      throw e;
    }
  },

  getProfile: async (userId: string): Promise<UserProfile | null> => {
    try {
      const snap = await getDoc(doc(db, 'users', userId));
      if (snap.exists()) {
        return snap.data() as UserProfile;
      }
      return null;
    } catch (e) {
      console.error("Failed to load profile from Firestore", e);
      return null;
    }
  }
};