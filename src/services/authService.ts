import { 
  auth, 
  db 
} from '../firebaseConfig';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { 
  setDoc, 
  doc, 
  getDoc 
} from 'firebase/firestore';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  role?: string;
}

export const authService = {
  // Register admin user
  registerAdmin: async (email: string, password: string, displayName: string = 'Admin') => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Store admin info in Firestore
      await setDoc(doc(db, 'admins', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName,
        role: 'admin',
        createdAt: new Date().toISOString(),
      });
      
      return user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Login admin user
  loginAdmin: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Logout
  logout: async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Get current user
  getCurrentUser: (): Promise<AuthUser | null> => {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', user.uid));
            const adminData = adminDoc.data();
            
            resolve({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName || adminData?.displayName,
              role: adminData?.role || 'user',
            });
          } catch (error) {
            resolve({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
            });
          }
        } else {
          resolve(null);
        }
        unsubscribe();
      });
    });
  },

  // Check if user is admin
  isAdmin: async (uid: string): Promise<boolean> => {
    try {
      const adminDoc = await getDoc(doc(db, 'admins', uid));
      return adminDoc.exists() && adminDoc.data()?.role === 'admin';
    } catch (error) {
      return false;
    }
  },

  // Watch auth state changes
  onAuthStateChanged: (callback: (user: AuthUser | null) => void) => {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', user.uid));
          const adminData = adminDoc.data();
          
          callback({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || adminData?.displayName,
            role: adminData?.role || 'user',
          });
        } catch (error) {
          callback({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
          });
        }
      } else {
        callback(null);
      }
    });
  },
};
