import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut, 
  User 
} from "firebase/auth";
import { auth } from '../services/firebase';
import { UserProfile } from '../types';
import { dbService } from '../services/dbService';

interface AuthContextType {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  isTrialExpired: boolean;
  userProfile: UserProfile | null;
  userId: string | null;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (email: string, pass: string) => Promise<User | null>;
  logout: () => void;
  updateProfile: (profile: UserProfile) => Promise<void>;
  checkTrialStatus: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isTrialExpired, setIsTrialExpired] = useState(false);

  const checkTrialStatus = () => {
    if (userProfile && userProfile.joinedAt) {
      const joinDate = new Date(userProfile.joinedAt);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - joinDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      // Block after 7 days
      setIsTrialExpired(diffDays > 7);
    } else {
      setIsTrialExpired(false);
    }
  };

  // Monitor Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch Profile
        const profile = await dbService.getProfile(user.uid);
        setUserProfile(profile);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Check trial whenever profile changes
  useEffect(() => {
    checkTrialStatus();
  }, [userProfile]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      return true;
    } catch (error) {
      console.error("Firebase Login Error:", error);
      return false;
    }
  };

  const register = async (email: string, pass: string): Promise<User | null> => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      return cred.user;
    } catch (error) {
      console.error("Firebase Register Error:", error);
      return null;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserProfile(null);
      setIsTrialExpired(false);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const updateProfile = async (profile: UserProfile) => {
    if (currentUser) {
      await dbService.saveProfile(currentUser.uid, profile);
      setUserProfile(profile);
    }
  };

  const isOnboarded = !!userProfile?.onboardingCompleted;

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated: !!currentUser, 
      isOnboarded, 
      isTrialExpired,
      userProfile,
      userId: currentUser?.uid || null,
      login, 
      register,
      logout,
      updateProfile,
      checkTrialStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};