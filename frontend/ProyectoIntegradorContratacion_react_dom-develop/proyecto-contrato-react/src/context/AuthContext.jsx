import { createContext, useContext, useEffect, useState } from 'react';
import { getLocalUsers, loginUser, registerUser } from '../services/userService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(getLocalUsers());
    const activeUser = localStorage.getItem('currentUser');
    if (activeUser) setUser(JSON.parse(activeUser));
  }, []);

  const register = async (newUser) => {
    try {
      const savedUser = await registerUser(newUser);
      setUsers(getLocalUsers());
      localStorage.setItem('currentUser', JSON.stringify(savedUser));
      setUser(savedUser);
      return { ok: true, message: 'Registro exitoso.' };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  };

  const login = async (documento) => {
    try {
      const foundUser = await loginUser(documento);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      setUser(foundUser);
      return { ok: true, message: 'Inicio de sesión exitoso.' };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, users, register, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
