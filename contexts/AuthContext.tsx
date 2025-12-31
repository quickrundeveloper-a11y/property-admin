'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

interface User {
  uid: string;
  email: string;
  displayName?: string;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
  lastLogin: Date;
  loginCount: number;
  isActive: boolean;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, additionalData?: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration issues
  useEffect(() => {
    setMounted(true);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);

      // Check if Firebase Firestore is available
      if (!db) {
        // Fallback for demo mode
        if ((email === 'admin@property.com' && password === 'admin123') || 
            (email === 'quickrundeveloper@gmail.com' && password === '123456')) {
          const mockUser: User = {
            uid: 'demo-user',
            email: email,
            displayName: email === 'quickrundeveloper@gmail.com' ? 'Quick Run Developer' : 'Demo Admin'
          };
          
          const mockProfile: UserProfile = {
            uid: 'demo-user',
            email: email,
            displayName: email === 'quickrundeveloper@gmail.com' ? 'Quick Run Developer' : 'Demo Admin',
            role: 'admin',
            createdAt: new Date(),
            updatedAt: new Date(),
            lastLogin: new Date(),
            loginCount: 1,
            isActive: true
          };
          
          setUser(mockUser);
          setUserProfile(mockProfile);
          console.log('✅ Demo login successful');
          return;
        } else {
          throw new Error('Invalid credentials');
        }
      }

      // Query Firestore database for user credentials
      console.log('🔍 Checking credentials in Firestore database...');
      
      const adminCollection = collection(db, 'admin');
      const q = query(
        adminCollection, 
        where('email', '==', email),
        where('password', '==', password)
      );
      
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        console.log('❌ No matching user found in database');
        throw new Error('Invalid email or password');
      }

      // User found in database
      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();
      
      console.log('✅ User found in database:', userData.email);

      const authenticatedUser: User = {
        uid: userDoc.id,
        email: userData.email,
        displayName: userData.displayName || userData.email
      };

      const authenticatedProfile: UserProfile = {
        uid: userDoc.id,
        email: userData.email,
        displayName: userData.displayName || userData.email,
        role: userData.role || 'admin',
        createdAt: userData.createdAt?.toDate() || new Date(),
        updatedAt: new Date(),
        lastLogin: new Date(),
        loginCount: (userData.loginCount || 0) + 1,
        isActive: true
      };

      setUser(authenticatedUser);
      setUserProfile(authenticatedProfile);
      
      console.log('✅ Login successful with Firestore database verification');
      
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, additionalData?: any) => {
    try {
      throw new Error('Registration not available - contact admin to create accounts');
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setUserProfile(null);
      console.log('✅ User logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    login,
    register,
    logout,
  };

  // Don't render children until mounted to prevent hydration issues
  if (!mounted) {
    return null;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};