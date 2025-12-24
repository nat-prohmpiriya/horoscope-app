import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';

const googleProvider = new GoogleAuthProvider();

// Sign in with email and password
export async function signInWithEmail(
  email: string,
  password: string
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

// Register with email and password
export async function registerWithEmail(
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);

  // Update display name if provided
  if (displayName) {
    await updateProfile(userCredential.user, { displayName });
  }

  // Send email verification
  await sendEmailVerification(userCredential.user);

  // Create user document in Firestore
  await createUserDocument(userCredential.user, 'email');

  return userCredential;
}

// Sign in with Google
export async function signInWithGoogle(): Promise<UserCredential> {
  const userCredential = await signInWithPopup(auth, googleProvider);

  // Check if user document exists, if not create it
  const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
  if (!userDoc.exists()) {
    await createUserDocument(userCredential.user, 'google');
  } else {
    // Update last login
    await setDoc(
      doc(db, 'users', userCredential.user.uid),
      { lastLoginAt: serverTimestamp() },
      { merge: true }
    );
  }

  return userCredential;
}

// Sign out
export async function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}

// Send password reset email
export async function resetPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

// Create user document in Firestore
async function createUserDocument(
  user: User,
  provider: 'email' | 'google'
): Promise<void> {
  const userRef = doc(db, 'users', user.uid);

  await setDoc(userRef, {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    provider,
    emailVerified: user.emailVerified,
    locale: 'th',
    timezone: 'Asia/Bangkok',
    subscriptionTier: 'free',
    subscriptionExpiresAt: null,
    profile: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  });
}

// Get current user
export function getCurrentUser(): User | null {
  return auth.currentUser;
}
