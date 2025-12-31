import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User } from 'firebase/auth';

// User Profile Interface
export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'user' | 'manager';
  createdAt: any;
  updatedAt: any;
  lastLogin: any;
  loginCount: number;
  isActive: boolean;
  profilePicture?: string;
  phone?: string;
  address?: string;
}

// Login Session Interface
export interface LoginSession {
  id?: string;
  uid: string;
  email: string;
  loginTime: any;
  ipAddress?: string;
  userAgent?: string;
  deviceInfo?: string;
  location?: string;
}

// Create or Update User Profile
export const createOrUpdateUserProfile = async (user: User, additionalData?: any): Promise<UserProfile> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    const userData: Partial<UserProfile> = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || additionalData?.displayName || '',
      updatedAt: serverTimestamp(),
      lastLogin: serverTimestamp(),
      ...additionalData
    };

    if (userSnap.exists()) {
      // Update existing user
      const existingData = userSnap.data() as UserProfile;
      userData.loginCount = (existingData.loginCount || 0) + 1;
      
      await updateDoc(userRef, userData);
      
      return {
        ...existingData,
        ...userData
      } as UserProfile;
    } else {
      // Create new user profile
      const newUserData: UserProfile = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || additionalData?.displayName || '',
        role: additionalData?.role || 'user',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        loginCount: 1,
        isActive: true,
        ...additionalData
      };

      await setDoc(userRef, newUserData);
      return newUserData;
    }
  } catch (error) {
    console.error('Error creating/updating user profile:', error);
    throw error;
  }
};

// Log Login Session
export const logLoginSession = async (user: User, sessionData?: any): Promise<void> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const sessionRef = collection(db, 'loginSessions');
    
    const loginSession: LoginSession = {
      uid: user.uid,
      email: user.email || '',
      loginTime: serverTimestamp(),
      ipAddress: sessionData?.ipAddress || 'Unknown',
      userAgent: sessionData?.userAgent || navigator.userAgent,
      deviceInfo: sessionData?.deviceInfo || getDeviceInfo(),
      location: sessionData?.location || 'Unknown'
    };

    await addDoc(sessionRef, loginSession);
  } catch (error) {
    console.error('Error logging login session:', error);
  }
};

// Get User Profile
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return userSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

// Get User Login History
export const getUserLoginHistory = async (uid: string, limitCount: number = 10): Promise<LoginSession[]> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const sessionsRef = collection(db, 'loginSessions');
    const q = query(
      sessionsRef,
      where('uid', '==', uid),
      orderBy('loginTime', 'desc')
      // Note: limit() is commented out to show all history, uncomment if needed
      // limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    const sessions: LoginSession[] = [];
    
    querySnapshot.forEach((doc) => {
      sessions.push({
        id: doc.id,
        ...doc.data()
      } as LoginSession);
    });
    
    return sessions;
  } catch (error) {
    console.error('Error getting login history:', error);
    return [];
  }
};

// Get All Users (Admin only)
export const getAllUsers = async (): Promise<UserProfile[]> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const usersRef = collection(db, 'users');
    const q = query(usersRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const users: UserProfile[] = [];
    
    querySnapshot.forEach((doc) => {
      users.push(doc.data() as UserProfile);
    });
    
    return users;
  } catch (error) {
    console.error('Error getting all users:', error);
    return [];
  }
};

// Update User Role
export const updateUserRole = async (uid: string, role: 'admin' | 'user' | 'manager'): Promise<void> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      role,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating user role:', error);
    throw error;
  }
};

// Deactivate User
export const deactivateUser = async (uid: string): Promise<void> => {
  try {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, {
      isActive: false,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error deactivating user:', error);
    throw error;
  }
};

// Helper function to get device info
function getDeviceInfo(): string {
  const userAgent = navigator.userAgent;
  let deviceInfo = 'Unknown Device';
  
  if (/Android/i.test(userAgent)) {
    deviceInfo = 'Android Device';
  } else if (/iPhone|iPad|iPod/i.test(userAgent)) {
    deviceInfo = 'iOS Device';
  } else if (/Windows/i.test(userAgent)) {
    deviceInfo = 'Windows PC';
  } else if (/Macintosh/i.test(userAgent)) {
    deviceInfo = 'Mac';
  } else if (/Linux/i.test(userAgent)) {
    deviceInfo = 'Linux';
  }
  
  return deviceInfo;
}