import { useState } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(()=> {
    const raw = localStorage.getItem('foodcast_user');
    return raw ? JSON.parse(raw) : null;
  });

  const login = async (username: string, password: string) => {
    const role = username === 'admin' ? 'superadmin' : 'user';
    const token = btoa(`${username}:${Date.now()}`);
    const u = { username, role, token };
    localStorage.setItem('foodcast_user', JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem('foodcast_user');
    setUser(null);
  };

  return { user, login, logout };
};
