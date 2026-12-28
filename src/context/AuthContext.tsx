import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, testConnection } from '../lib/firebase';
import { fetchWebsiteSettings } from '../lib/firestoreService';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  DEFAULT_WEBSITE_SETTINGS,
  StudentRecord,
  UserProfile,
  WebsiteSettings,
} from '../types/platform';
import { sanitizeText } from '../utils/validation';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  userProfile: UserProfile | null;
  studentRecord: StudentRecord | null;
  isAdmin: boolean;
  settings: WebsiteSettings;
  refreshSettings: () => Promise<void>;
  refreshStudentData: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (fullName: string, email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [studentRecord, setStudentRecord] = useState<StudentRecord | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_WEBSITE_SETTINGS);

  const refreshSettings = useCallback(async () => {
    try {
      const loaded = await fetchWebsiteSettings();
      setSettings(loaded);
    } catch {
      // Fall back cleanly to default verified branding when offline or unset
    }
  }, []);

  const loadUserRecords = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setUserProfile(null);
      setStudentRecord(null);
      setIsAdmin(false);
      return;
    }

    const emailMatchesBootstrap =
      firebaseUser.emailVerified &&
      (firebaseUser.email || '').toLowerCase() === ADMIN_BOOTSTRAP_EMAIL.toLowerCase();

    let adminFlag = emailMatchesBootstrap;
    try {
      const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
      if (adminDoc.exists() && firebaseUser.emailVerified) {
        adminFlag = true;
      }
    } catch {
      // Non-admins cleanly remain false
    }
    setIsAdmin(adminFlag);

    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUserProfile(userSnap.data() as UserProfile);
      } else {
        const newProfile: UserProfile = {
          uid: firebaseUser.uid,
          email: sanitizeText(firebaseUser.email || '', 160),
          displayName: sanitizeText(
            firebaseUser.displayName || (firebaseUser.email || 'Student').split('@')[0],
            120
          ),
          mobile: '',
          school: '',
          grade: '',
          role: 'student',
          accessApproved: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(userRef, newProfile);
        setUserProfile(newProfile);
      }
    } catch {
      // Profile creation can fail silently if account is offline/unverified; surface in UI when writing
    }

    try {
      const studentSnap = await getDoc(doc(db, 'students', firebaseUser.uid));
      if (studentSnap.exists()) {
        setStudentRecord({ ...(studentSnap.data() as StudentRecord), uid: studentSnap.id });
      } else {
        setStudentRecord(null);
      }
    } catch {
      setStudentRecord(null);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void refreshSettings();
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      void loadUserRecords(firebaseUser).finally(() => {
        setAuthReady(true);
      });
    });
    return unsub;
  }, [loadUserRecords, refreshSettings]);

  const refreshStudentData = useCallback(async () => {
    await loadUserRecords(auth.currentUser);
  }, [loadUserRecords]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }, []);

  const registerWithEmail = useCallback(
    async (fullName: string, email: string, password: string) => {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const cleanName = sanitizeText(fullName, 120);
      await updateProfile(cred.user, { displayName: cleanName });
      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        email: sanitizeText(email, 160),
        displayName: cleanName,
        mobile: '',
        school: '',
        grade: '',
        role: 'student',
        accessApproved: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      try {
        await sendEmailVerification(cred.user);
      } catch {
        // Non-fatal if verification email is throttled
      }
      await loadUserRecords(cred.user);
    },
    [loadUserRecords]
  );

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    setUserProfile(null);
    setStudentRecord(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        userProfile,
        studentRecord,
        isAdmin,
        settings,
        refreshSettings,
        refreshStudentData,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        resetPassword,
        resendVerificationEmail,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
