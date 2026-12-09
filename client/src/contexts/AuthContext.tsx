import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { DEMO_USERS } from '@/data/demoData';
import type { AuthUser, CareerStage, UserRole } from '@/types';

interface RegisterPayload {
  name: string;
  email: string;
  role: 'candidate' | 'recruiter';
  careerStage?: CareerStage;
  companyName?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loginAsDemoRole: (role: UserRole) => AuthUser;
  loginWithEmail: (email: string) => AuthUser;
  registerAccount: (payload: RegisterPayload) => AuthUser;
  logout: () => void;
}

const STORAGE_KEY = 'careersetu_demo_user';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadStoredUser());

  const persistUser = useCallback((next: AuthUser | null) => {
    setUser(next);
    if (typeof window !== 'undefined') {
      if (next) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const loginAsDemoRole = useCallback(
    (role: UserRole): AuthUser => {
      const demoUser = DEMO_USERS[role] ?? DEMO_USERS.candidate;
      persistUser(demoUser);
      return demoUser;
    },
    [persistUser]
  );

  const loginWithEmail = useCallback(
    (email: string): AuthUser => {
      const normalized = email.trim().toLowerCase();
      if (normalized.includes('superadmin')) {
        persistUser(DEMO_USERS.super_admin);
        return DEMO_USERS.super_admin;
      }
      if (normalized.includes('companyadmin')) {
        persistUser(DEMO_USERS.company_admin);
        return DEMO_USERS.company_admin;
      }
      if (normalized.includes('recruiter')) {
        persistUser(DEMO_USERS.recruiter);
        return DEMO_USERS.recruiter;
      }
      const candidate = {
        ...DEMO_USERS.candidate,
        email: normalized || DEMO_USERS.candidate.email,
      };
      persistUser(candidate);
      return candidate;
    },
    [persistUser]
  );

  const registerAccount = useCallback(
    (payload: RegisterPayload): AuthUser => {
      const initials = payload.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');

      const created: AuthUser = {
        id: `user-${Date.now()}`,
        name: payload.name,
        email: payload.email,
        role: payload.role,
        careerStage: payload.role === 'candidate' ? payload.careerStage ?? 'fresher' : undefined,
        companyId: payload.role === 'recruiter' ? 'comp-1' : undefined,
        companyName: payload.role === 'recruiter' ? payload.companyName : undefined,
        avatarInitials: initials || 'CS',
        isDemo: true,
      };
      persistUser(created);
      return created;
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loginAsDemoRole,
        loginWithEmail,
        registerAccount,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
