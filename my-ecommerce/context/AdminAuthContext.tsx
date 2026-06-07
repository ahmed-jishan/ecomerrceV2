'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

interface AdminAuthContextType {
  admin: any | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const ADMIN_EMAILS = ['admin@example.com'];

export const AdminAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [admin, setAdmin] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for existing session
    try {
      const storedAdmin = localStorage.getItem('admin_session');
      if (storedAdmin) {
        const parsed = JSON.parse(storedAdmin);
        if (parsed.email && ADMIN_EMAILS.includes(parsed.email)) {
          setAdmin(parsed);
        }
      }
    } catch (e) { /* ignore */ }
    setIsLoading(false);

    // Lazy init Firebase in background (non-blocking)
    try {
      const { initFirebase } = require('@/lib/firebase');
      if (initFirebase) initFirebase();
    } catch (e) { /* ignore */ }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      if (!ADMIN_EMAILS.includes(email)) {
        throw new Error('Unauthorized email - Access denied');
      }

      // Dynamically import
      let authInstance: any = null;
      
      try {
        const { auth, initFirebase } = await import('@/lib/firebase');
        if (initFirebase) await initFirebase();
        authInstance = auth;
      } catch {
        throw new Error('Firebase not available. Check your config.');
      }

      if (!authInstance) {
        throw new Error('Firebase auth not initialized');
      }

      const { signInWithEmailAndPassword } = await import('firebase/auth');
      const userCredential = await signInWithEmailAndPassword(authInstance, email, password);

      const userData = {
        email: userCredential.user.email,
        uid: userCredential.user.uid,
      };
      try { localStorage.setItem('admin_session', JSON.stringify(userData)); } catch {}

      setAdmin(userData);
      toast.success('Welcome back, Admin!', { icon: '👋' });
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      localStorage.removeItem('admin_session');
      
      try {
        const { auth } = await import('@/lib/firebase');
        if (auth) {
          const { signOut } = await import('firebase/auth');
          await signOut(auth).catch(() => {});
        }
      } catch {}
    } catch {}

    setAdmin(null);
    toast.success('Logged out successfully');
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAdmin: !!admin,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return context;
};