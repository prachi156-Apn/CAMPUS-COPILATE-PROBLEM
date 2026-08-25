import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types/index.js';
import { ApiClient } from './api.js';

interface AuthContextType {
  user: UserProfile;
  role: UserRole;
  setRole: (role: UserRole) => void;
  switchDemoUser: (targetRole: UserRole) => void;
  isAuthenticated: boolean;
}

const DEMO_USERS: Record<UserRole, UserProfile> = {
  STUDENT: {
    uid: 'std-101',
    name: 'Alex Rivera',
    email: 'alex.rivera@student.campus.edu',
    role: 'STUDENT',
    department: 'Computer Science & Engineering',
    studentId: 'CS2023-8941',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-08-10T09:00:00.000Z'
  },
  ADMIN: {
    uid: 'admin-001',
    name: 'Dr. Evelyn Vance',
    email: 'evelyn.vance@campus.edu',
    role: 'ADMIN',
    department: 'Office of the Dean & Operations',
    studentId: 'EMP-AD-001',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-01-15T08:30:00.000Z'
  },
  STAFF: {
    uid: 'staff-elec',
    name: 'Marcus Thorne',
    email: 'marcus.thorne@campus.edu',
    role: 'STAFF',
    department: 'Electrical Maintenance',
    studentId: 'EMP-MT-104',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-03-01T10:15:00.000Z'
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('STUDENT');
  const [user, setUser] = useState<UserProfile>(DEMO_USERS.STUDENT);

  useEffect(() => {
    ApiClient.setUser({
      uid: user.uid,
      role: user.role,
      name: user.name,
      email: user.email
    });
  }, [user]);

  const switchDemoUser = (targetRole: UserRole) => {
    const selected = DEMO_USERS[targetRole];
    setUser(selected);
    setRoleState(targetRole);
    ApiClient.setUser({
      uid: selected.uid,
      role: selected.role,
      name: selected.name,
      email: selected.email
    });
  };

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    setUser(prev => ({ ...prev, role: newRole }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        setRole,
        switchDemoUser,
        isAuthenticated: true
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
