import { useCallback, useState } from 'react';
import { v4 as uuid } from 'uuid';
import { AppUser, NewAppUser } from '../types/User';

export function useUsers() {
  const [users, setUsers] = useState<AppUser[]>(() => {
    const now = new Date().toISOString();
    return [
      { id: uuid(), firstName: 'Admin', lastName: 'User', email: 'admin@example.com', role: 'admin', status: 'active', department: 'Operations', createdAt: now, updatedAt: now },
      { id: uuid(), firstName: 'Jane', lastName: 'Nurse', email: 'jane.nurse@example.com', role: 'nurse', status: 'active', department: 'Immunization', createdAt: now, updatedAt: now },
    ];
  });

  const addUser = useCallback((data: NewAppUser) => {
    const now = new Date().toISOString();
    const newUser: AppUser = { id: uuid(), createdAt: now, updatedAt: now, ...data };
    setUsers(prev => [newUser, ...prev]);
    return newUser;
  }, []);

  const updateUser = useCallback((id: string, patch: Partial<AppUser>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...patch, updatedAt: new Date().toISOString() } : u));
  }, []);

  const removeUser = useCallback((id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  }, []);

  return { users, addUser, updateUser, removeUser };
}
