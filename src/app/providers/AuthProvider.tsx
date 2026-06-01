import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { AuthUser } from '../../features/auth/types';
import {
  configureGoogleSignIn,
  signInWithGoogle,
  signInWithApple,
  signInWithEmailPassword,
  signUpWithEmailPassword,
  logoutUser,
} from '../../features/auth/services/authService';

type AuthContextValue = {
  user: AuthUser | null;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  loginAsGuest: () => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type Props = {
  children: ReactNode;
};

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    configureGoogleSignIn();
  }, []);

  const loginWithEmail = async (email: string, password: string) => {
    const authUser = await signInWithEmailPassword(email, password);
    setUser(authUser);
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    const authUser = await signUpWithEmailPassword(name, email, password);
    setUser(authUser);
  };

  const loginWithGoogle = async () => {
    const authUser = await signInWithGoogle();
    setUser(authUser);
  };

  const loginWithApple = async () => {
    const authUser = await signInWithApple();
    setUser(authUser);
  };

  const loginAsGuest = () => {
    setUser({
      id: 'guest',
      name: 'Guest',
      provider: 'guest',
    });
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {}
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loginWithEmail,
        signUpWithEmail,
        loginWithGoogle,
        loginWithApple,
        loginAsGuest,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};